import React from 'react';
import { UserProfileState } from '../types';
import { ACHIEVEMENTS, getRankInfo } from '../utils/gamification';
import { analyzeWeakKeys } from '../utils/adaptive';
import { useTranslations } from '../i18n';
import { Sparkles } from 'lucide-react';
import { PixelIcon } from './PixelArt';
import { AnimalAvatarSvg } from './AnimalSprite';

interface StatsViewProps {
  profile: UserProfileState;
  onStartSmartDrill: () => void;
}

export const StatsView: React.FC<StatsViewProps> = ({ profile, onStartSmartDrill }) => {
  const lang = profile.settings.uiLanguage;
  const t = useTranslations(lang);
  const rank = getRankInfo(profile.xp);
  const weakKeys = analyzeWeakKeys(profile.keyMetrics).slice(0, 8);

  const passedSessions = profile.history.filter((s) => s.passed);
  const bestWpm = passedSessions.reduce((m, s) => Math.max(m, s.wpm), 0);
  const avgAccuracy =
    profile.history.length > 0
      ? Math.round(profile.history.reduce((s, x) => s + x.accuracy, 0) / profile.history.length)
      : 100;

  const goalPct = Math.min(
    100,
    Math.round((profile.todayTypedSeconds / (profile.dailyGoalMinutes * 60)) * 100)
  );

  return (
    <section className="stats-dashboard">
      <div className="stats-kpi-grid">
        <div className="stat-panel-card">
          <div className="stat-panel-head">
            <PixelIcon id="bolt" />
            <span>{t.stats_best_speed}</span>
          </div>
          <div className="stat-big-num">
            {bestWpm} <small>{t.metric_wpm}</small>
          </div>
          <p className="stat-sub-note">
            {rank.title[lang]} • {t.stats_level_prefix} {rank.level} ({profile.xp} XP)
          </p>
        </div>

        <div className="stat-panel-card">
          <div className="stat-panel-head">
            <PixelIcon id="target" />
            <span>{t.stats_avg_accuracy}</span>
          </div>
          <div className="stat-big-num">{avgAccuracy}%</div>
          <p className="stat-sub-note">
            {profile.history.length} {t.stats_sessions_recorded}
          </p>
        </div>

        <div className="stat-panel-card">
          <div className="stat-panel-head">
            <PixelIcon id="flame" />
            <span>{t.stats_daily_goal}</span>
          </div>
          <div className="stat-big-num">
            {profile.streakDays} <small>{t.stats_days}</small>
          </div>
          <div className="metric-progress-track" style={{ marginTop: 8 }}>
            <div className="metric-progress-fill" style={{ width: `${goalPct}%` }} />
          </div>
          <p className="stat-sub-note">
            {Math.floor(profile.todayTypedSeconds / 60)} / {profile.dailyGoalMinutes}{' '}
            {t.stats_min_today}
          </p>
        </div>
      </div>

      <div className="stats-two-col">
        <div className="stat-panel-card">
          <div className="panel-flex-between">
            <div>
              <h3>
                <PixelIcon id="keycap" /> {t.stats_weak_keys_title}
              </h3>
              <p className="stat-sub-note">{t.stats_weak_keys_sub}</p>
            </div>
            <button type="button" className="btn-blue-restart" onClick={onStartSmartDrill}>
              <Sparkles size={15} />
              {t.stats_btn_practice_weak}
            </button>
          </div>

          {weakKeys.length === 0 ? (
            <p className="empty-state-msg">{t.stats_weak_empty}</p>
          ) : (
            <div className="weak-keys-grid">
              {weakKeys.map((item) => (
                <div key={item.char} className="weak-key-tile">
                  <kbd className="weak-key-cap">{item.char.toUpperCase()}</kbd>
                  <div className="weak-key-details">
                    <span>
                      {t.stats_acc_short}{' '}
                      <strong>{Math.round((1 - item.errorRate) * 100)}%</strong>
                    </span>
                    <span>{item.avgLatencyMs} ms</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="stat-panel-card">
          <h3>
            <PixelIcon id="medal" /> {t.stats_achievements_title} (
            {profile.unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </h3>
          <div className="achievements-list">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = profile.unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`achievement-badge-item ${unlocked ? 'unlocked' : 'locked'}`}
                >
                  <span className="ach-emoji">
                    <AnimalAvatarSvg animal={ach.animal} size={30} monoOnly={!unlocked} />
                  </span>
                  <div>
                    <div className="ach-title">{ach.title[lang]}</div>
                    <div className="ach-desc">{ach.description[lang]}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="stat-panel-card">
        <h3>{t.stats_recent_history}</h3>
        {profile.history.length === 0 ? (
          <p className="empty-state-msg">{t.stats_history_empty}</p>
        ) : (
          <div className="history-table-wrap">
            <table className="history-table">
              <thead>
                <tr>
                  <th>{t.stats_col_stage}</th>
                  <th>{t.stats_col_result}</th>
                  <th>{t.metric_wpm}</th>
                  <th>{t.res_accuracy}</th>
                  <th>{t.stats_col_time}</th>
                </tr>
              </thead>
              <tbody>
                {profile.history.slice(0, 10).map((h) => (
                  <tr key={h.id}>
                    <td>
                      <strong>{h.title}</strong>
                    </td>
                    <td>
                      {h.passed ? (
                        <span className="badge-pass">{'★'.repeat(Math.max(1, h.stars))}</span>
                      ) : (
                        <span className="badge-fail">
                          {h.failedReason === 'timeout'
                            ? t.stats_fail_timeout
                            : t.stats_fail_accuracy}
                        </span>
                      )}
                    </td>
                    <td>{h.wpm}</td>
                    <td>{h.accuracy}%</td>
                    <td>{h.durationSec}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
