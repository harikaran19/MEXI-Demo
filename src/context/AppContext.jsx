import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [showExecBrief, setShowExecBrief] = useState(false);
  const [trackedActions, setTrackedActions] = useState([]);
  const [integrations, setIntegrations] = useState({ email: true, sap: true, teams: true });

  const trackAction = (action) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ' IST';
    setTrackedActions(prev => [
      { id: Date.now(), text: action.t, source: action.s, signalName: action.signalName, sigId: action.sigId, status: 'open', addedAt: timeStr },
      ...prev,
    ]);
  };

  const updateActionStatus = (id, status) => {
    setTrackedActions(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const removeAction = (id) => {
    setTrackedActions(prev => prev.filter(a => a.id !== id));
  };

  const toggleIntegration = (id) => {
    setIntegrations(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AppContext.Provider value={{ showExecBrief, setShowExecBrief, trackedActions, trackAction, updateActionStatus, removeAction, integrations, toggleIntegration }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
