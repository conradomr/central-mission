function saveState(state) {
  return PluginAPI.persistDataSynced(JSON.stringify(state));
}


function tr(key, fallback) {
  try {
    var value = PluginAPI.translate(key);
    return typeof value === 'string' && value && value !== key ? value : fallback;
  } catch (e) {
    return fallback;
  }
}

function normalizeState(raw) {
  var state = { version: 1, currentTaskId: null, startedAt: null, history: [] };
  if (!raw) return state;
  var parsed;
  try { parsed = JSON.parse(raw); } catch (e) { return state; }
  if (!parsed || typeof parsed !== 'object') return state;

  if (typeof parsed.currentTaskId === 'string') state.currentTaskId = parsed.currentTaskId;
  if (typeof parsed.startedAt === 'string') state.startedAt = parsed.startedAt;
  if (Array.isArray(parsed.history)) {
    state.history = parsed.history
      .filter(function (h) { return h && typeof h === 'object' && typeof h.taskId === 'string'; })
      .map(function (h) {
        return {
          taskId: h.taskId,
          startedAt: typeof h.startedAt === 'string' ? h.startedAt : null,
          endedAt: typeof h.endedAt === 'string' ? h.endedAt : null,
          outcome: h.outcome === 'replaced' ? 'replaced' : 'completed',
        };
      });
  }
  return state;
}

function loadState() {
  return PluginAPI.loadSyncedData().then(normalizeState);
}

function idsFromDeletePayload(payload) {
  var ids = [];
  if (!payload || typeof payload !== 'object') return ids;
  if (typeof payload.taskId === 'string') ids.push(payload.taskId);
  if (Array.isArray(payload.taskIds)) {
    payload.taskIds.forEach(function (id) { if (typeof id === 'string') ids.push(id); });
  }
  if (typeof payload.id === 'string') ids.push(payload.id);
  if (payload.task && typeof payload.task.id === 'string') ids.push(payload.task.id);
  return ids.filter(function (id, i) { return ids.indexOf(id) === i; });
}

function buildById(tasks, archived) {
  var byId = {};
  (tasks || []).concat(archived || []).forEach(function (t) {
    if (t && t.id) byId[t.id] = t;
  });
  return byId;
}

function removeIdsFromState(state, ids) {
  if (!ids.length) return false;
  var removed = {};
  ids.forEach(function (id) { removed[id] = true; });
  var changed = false;

  if (state.currentTaskId && removed[state.currentTaskId]) {
    state.currentTaskId = null;
    state.startedAt = null;
    changed = true;
  }

  var before = state.history.length;
  state.history = state.history.filter(function (h) { return !removed[h.taskId]; });
  if (state.history.length !== before) changed = true;
  return changed;
}

function reconcileWithExistingTasks(state, byId) {
  var changed = false;
  if (state.currentTaskId && !byId[state.currentTaskId]) {
    state.currentTaskId = null;
    state.startedAt = null;
    changed = true;
  }
  var before = state.history.length;
  state.history = state.history.filter(function (h) { return !!byId[h.taskId]; });
  if (state.history.length !== before) changed = true;
  return changed;
}

function handleCompletedOutside(current, state) {
  state.history = state.history.filter(function (h) { return h.taskId !== current.id; });
  state.history.unshift({
    taskId: current.id,
    startedAt: state.startedAt || new Date(current.created || Date.now()).toISOString(),
    endedAt: new Date().toISOString(),
    outcome: 'completed',
  });
  state.currentTaskId = null;
  state.startedAt = null;
  saveState(state);
  PluginAPI.showSnack({
    msg: tr('PLUGIN_SNACK.COMPLETED_OUTSIDE', 'Mission completed outside the plugin. Pick the next one.'),
    type: 'INFO',
  });
}

function readTasks() {
  return PluginAPI.getTasks().then(function (tasks) {
    return PluginAPI.getArchivedTasks().then(function (archived) {
      return { tasks: tasks, archived: archived };
    }).catch(function () {
      return { tasks: tasks, archived: null };
    });
  });
}

function onTaskDelete(payload) {
  var ids = idsFromDeletePayload(payload);
  if (!ids.length) return;
  loadState().then(function (state) {
    if (removeIdsFromState(state, ids)) {
      saveState(state);
      PluginAPI.showSnack({
        msg: tr('PLUGIN_SNACK.DELETED_OUTSIDE', 'Mission task deleted outside the plugin: entry removed from history.'),
        type: 'INFO',
      });
    }
  }).catch(function () {});
}

function syncCurrentMission() {
  loadState().then(function (state) {
    if (!state.currentTaskId) return;
    return readTasks().then(function (result) {
      var byId = buildById(result.tasks, result.archived);
      var current = byId[state.currentTaskId];

      if (current && current.isDone) {
        handleCompletedOutside(current, state);
        return;
      }
      if (result.archived && reconcileWithExistingTasks(state, byId)) {
        saveState(state);
      }
    });
  }).catch(function () {});
}

PluginAPI.registerHook(PluginAPI.Hooks.TASK_DELETE, onTaskDelete);
PluginAPI.registerHook(PluginAPI.Hooks.TASK_COMPLETE, syncCurrentMission);
PluginAPI.registerHook(PluginAPI.Hooks.TASK_UPDATE, syncCurrentMission);
PluginAPI.registerHook(PluginAPI.Hooks.DATA_CHANGED, syncCurrentMission);
if (PluginAPI.Hooks.PERSISTED_DATA_CHANGED) {
  PluginAPI.registerHook(PluginAPI.Hooks.PERSISTED_DATA_CHANGED, syncCurrentMission);
}

PluginAPI.registerMenuEntry({
  label: 'Central Mission',
  icon: 'explore',
  onClick: () => {
    PluginAPI.showIndexHtmlAsView();
  },
});
