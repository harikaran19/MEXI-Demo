import React, { useState } from 'react';
import TopbarLeftRail from './TopbarLeftRail';
import TopbarDataTrust from './TopbarDataTrust';
import TopbarClock from './TopbarClock';
import TopbarUser from './TopbarUser';
import AlertsPanel from './AlertsPanel';
import ActionTracker from './ActionTracker';
import { useApp } from '../../context/AppContext';

export default function Topbar({ leftPanelOpen, toggleLeftPanel, currentRole, roleData, showToast, openSettings, openProfile, onSignOut, openPanel, openTeams, openBrief }) {
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const { trackedActions, integrations } = useApp();
  const ALERT_COUNT = 2;
  const openActionsCount = trackedActions.filter(a => a.status === 'open').length;

  return (
    <header className={`topbar ${!leftPanelOpen ? 'panel-collapsed' : ''}`} id="topbar">
      <TopbarLeftRail
        leftPanelOpen={leftPanelOpen}
        toggleLeftPanel={toggleLeftPanel}
      />

      <div className="tb-right-section">
        <span className="tb-client">ACMA Industries</span>
        <div className="tb-sep"></div>

        <TopbarDataTrust showToast={showToast} />

        <div className="tb-right">
          <TopbarClock />

          {/* Integration status icons */}
          {integrations['teams'] && (
            <div className="tb-icon-btn" title="Microsoft Teams connected" onClick={openTeams} style={{ background: 'rgba(80,89,201,0.15)', borderColor: 'rgba(80,89,201,0.3)', cursor: 'pointer' }}>
              <svg viewBox="0 0 2228.833 2073.333" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
                <path d="M1554.637 777.5h575.713c54.391 0 98.483 44.092 98.483 98.483v524.398c0 199.901-162.051 361.952-361.952 361.952h-1.711c-199.901.028-361.975-162.023-361.975-361.924V828.971c0-28.427 23.044-51.471 51.442-51.471z" fill="#5059C9"/>
                <circle cx="1943.75" cy="440.583" r="233.25" fill="#5059C9"/>
                <circle cx="1218.083" cy="336.917" r="336.917" fill="#7B83EB"/>
                <path d="M1667.323 777.5H717.01c-53.743 1.33-96.257 45.931-94.927 99.675v598.105c-7.825 322.069 247.353 590.383 569.422 598.208 322.069-7.825 577.247-276.139 569.422-598.208V877.175c1.33-53.744-41.184-98.345-94.927-99.675h.323z" fill="#7B83EB"/>
                <path d="M1244 777.5v838.145c-.258 38.435-23.549 72.964-59.09 87.598a91.856 91.856 0 01-35.765 7.257H667.613c-6.738-17.105-12.958-34.21-18.142-51.833a631.287 631.287 0 01-27.472-183.49V877.045c-1.33-53.614 41.054-98.084 94.568-99.545H1244z" fill="url(#a)" opacity=".1"/>
                <path d="M1192.167 777.5v889.978a91.802 91.802 0 01-7.257 35.765c-14.634 35.541-49.163 58.832-87.598 59.09H691.975c-8.812-17.105-17.105-34.21-24.362-51.833-7.257-17.623-12.958-34.21-18.142-51.833a631.282 631.282 0 01-27.472-183.49V877.045c-1.33-53.614 41.054-98.084 94.568-99.545h475.6z" fill="url(#b)" opacity=".2"/>
                <path d="M1192.167 777.5v786.312c-.395 52.223-42.345 94.174-94.568 94.568H649.833a631.282 631.282 0 01-27.472-183.49V877.045c-1.33-53.614 41.054-98.084 94.568-99.545h475.238z" fill="url(#c)" opacity=".2"/>
                <path d="M1140.333 777.5v786.312c-.395 52.223-42.345 94.174-94.568 94.568H649.833a631.282 631.282 0 01-27.472-183.49V877.045c-1.33-53.614 41.054-98.084 94.568-99.545h423.404z" fill="url(#d)" opacity=".2"/>
                <path d="M1244 509.522v163.275c-8.812.518-17.105 1.037-25.917 1.037-8.812 0-17.105-.518-25.917-1.037a284.472 284.472 0 01-51.833-10.367c-104.963-29.033-181.747-119.676-192.633-228.45a288.56 288.56 0 01-.518-25.917h192.374c53.743 1.33 97.215 44.801 104.444 101.459z" fill="url(#e)" opacity=".1"/>
                <path d="M1192.167 561.355v111.442a284.472 284.472 0 01-51.833-10.367c-104.963-29.033-181.747-119.676-192.633-228.45h150.999c53.742 1.33 97.214 44.801 93.467 127.375z" fill="url(#f)" opacity=".2"/>
                <path d="M1192.167 561.355v111.442a284.472 284.472 0 01-51.833-10.367c-104.963-29.033-181.747-119.676-192.633-228.45h150.999c53.742 1.33 97.214 44.801 93.467 127.375z" fill="url(#g)" opacity=".2"/>
                <path d="M1140.333 561.355v101.075c-104.963-29.033-181.747-119.676-192.633-228.45h99.166c53.742 1.33 97.214 44.801 93.467 127.375z" fill="url(#h)" opacity=".2"/>
                <linearGradient id="a" x1="1022.55" y1="777.5" x2="1022.55" y2="1702.5" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <linearGradient id="b" x1="980.47" y1="777.5" x2="980.47" y2="1762.5" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <linearGradient id="c" x1="961.13" y1="777.5" x2="961.13" y2="1658.38" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <linearGradient id="d" x1="935.17" y1="777.5" x2="935.17" y2="1658.38" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <path d="M95.01 373.333h1132.82c52.473 0 95.01 42.538 95.01 95.01v1132.82c0 52.473-42.538 95.01-95.01 95.01H95.01C42.538 1696.173 0 1653.635 0 1601.163V468.343c0-52.472 42.538-95.01 95.01-95.01z" fill="#4b53bc"/>
                <path d="M820.211 828.193H630.241v517.297H509.211V828.193H320.123V727.844H820.21v100.349zm-36.537 517.297V727.844h124.443v617.646H783.674z" fill="#fff"/>
                <linearGradient id="e" x1="1126.19" y1="433.98" x2="1126.19" y2="673.8" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <linearGradient id="f" x1="1080.3" y1="433.98" x2="1080.3" y2="672.8" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <linearGradient id="g" x1="1080.3" y1="433.98" x2="1080.3" y2="672.8" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
                <linearGradient id="h" x1="1043.75" y1="433.98" x2="1043.75" y2="662.43" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#5a62c3"/><stop offset=".5" stopColor="#4d55bd"/><stop offset="1" stopColor="#3940ab"/></linearGradient>
              </svg>
            </div>
          )}
          {integrations['slack'] && (
            <div className="tb-icon-btn" title="Slack connected" style={{ background: 'rgba(74,21,75,0.15)', borderColor: 'rgba(74,21,75,0.3)' }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <rect width="24" height="24" rx="4" fill="#4A154B"/>
                <path d="M8.5 14.5a1.5 1.5 0 0 1-3 0v-4a1.5 1.5 0 0 1 3 0v4z" fill="#E01E5A"/>
                <path d="M14.5 8.5a1.5 1.5 0 0 1 0-3h4a1.5 1.5 0 0 1 0 3h-4z" fill="#36C5F0"/>
                <path d="M15.5 14.5a1.5 1.5 0 0 1 3 0v4a1.5 1.5 0 0 1-3 0v-4z" fill="#2EB67D"/>
                <path d="M9.5 15.5a1.5 1.5 0 0 1 0 3H5.5a1.5 1.5 0 0 1 0-3h4z" fill="#ECB22E"/>
              </svg>
            </div>
          )}

          {/* Action Tracker */}          <div
            className="tb-icon-btn"
            onClick={() => { setTrackerOpen(o => !o); setAlertsOpen(false); }}
            title="Action Tracker"
            style={{ position: 'relative' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 11 12 14 22 4"/>
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            {openActionsCount > 0 && (
              <span style={{
                position: 'absolute', top: '4px', right: '4px',
                minWidth: '15px', height: '15px', borderRadius: '8px',
                background: '#A16207', border: '1.5px solid var(--topbar)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--f-body)', fontSize: '8px', fontWeight: 800,
                color: '#fff', padding: '0 3px',
              }}>{openActionsCount}</span>
            )}
          </div>

          {/* Alert bell */}
          <div
            className="tb-icon-btn"
            onClick={() => { setAlertsOpen(o => !o); setTrackerOpen(false); }}
            title="Alerts"
            style={{ position: 'relative' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span style={{
              position: 'absolute', top: '5px', right: '4px',
              minWidth: '15px', height: '15px', borderRadius: '8px',
              background: '#FF4D4D', border: '1.5px solid var(--topbar)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--f-body)', fontSize: '8px', fontWeight: 800,
              color: '#fff', padding: '0 3px',
            }}>{ALERT_COUNT}</span>
          </div>

          {/* Brief button — right of alert */}
          <div
            onClick={openBrief}
            className="tb-icon-btn"
            title="Executive Brief"
            style={{ fontFamily: 'var(--f-body)', fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.85)', width: 'auto', padding: '0 12px', letterSpacing: '.02em' }}
          >
            Brief
          </div>

          <TopbarUser
            roleData={roleData}
            showToast={showToast}
            openSettings={openSettings}
            openProfile={openProfile}
            onSignOut={onSignOut}
          />
        </div>
      </div>

      <AlertsPanel
        isOpen={alertsOpen}
        onClose={() => setAlertsOpen(false)}
        openPanel={openPanel}
      />
      <ActionTracker
        isOpen={trackerOpen}
        onClose={() => setTrackerOpen(false)}
        openPanel={openPanel}
      />
    </header>
  );
}
