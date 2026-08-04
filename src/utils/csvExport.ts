import { Goal, ProgressLog } from '../types';

/**
 * Export data structure as JSON file download
 */
export function exportToJSON(goals: Goal[], logs: ProgressLog[]) {
  const data = {
    app: 'ProgressTracker',
    version: '1.0',
    exportedAt: new Date().toISOString(),
    goals,
    logs
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(data, null, 2)
  )}`;
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute(
    'download',
    `progress_tracker_backup_${new Date().toISOString().split('T')[0]}.json`
  );
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/**
 * Export goals summary to CSV file
 */
export function exportGoalsToCSV(goals: Goal[], logs: ProgressLog[]) {
  const headers = [
    'Goal ID',
    'Title',
    'Description',
    'Category',
    'Current Value',
    'Target Value',
    'Unit',
    'Progress %',
    'Status',
    'Deadline',
    'Created At',
    'Updated At'
  ];

  const rows = goals.map(g => {
    const pct = g.targetValue > 0 ? ((g.currentValue / g.targetValue) * 100).toFixed(1) : '0';
    return [
      `"${g.id}"`,
      `"${g.title.replace(/"/g, '""')}"`,
      `"${g.description.replace(/"/g, '""')}"`,
      `"${g.category}"`,
      g.currentValue,
      g.targetValue,
      `"${g.unit}"`,
      `"${pct}%"`,
      `"${g.status}"`,
      `"${g.deadline || ''}"`,
      `"${g.createdAt}"`,
      `"${g.updatedAt}"`
    ];
  });

  // Log detailed CSV section
  const logHeaders = ['Log ID', 'Goal Title', 'Change Amount', 'New Total Value', 'Note', 'Timestamp'];
  const logRows = logs.map(l => {
    const parentGoal = goals.find(g => g.id === l.goalId);
    return [
      `"${l.id}"`,
      `"${(parentGoal?.title || 'Unknown Goal').replace(/"/g, '""')}"`,
      l.changeAmount,
      l.newValue,
      `"${(l.note || '').replace(/"/g, '""')}"`,
      `"${l.timestamp}"`
    ];
  });

  const csvContent =
    'data:text/csv;charset=utf-8,' +
    encodeURIComponent(
      '=== GOALS SUMMARY ===\n' +
      headers.join(',') + '\n' +
      rows.map(e => e.join(',')).join('\n') +
      '\n\n=== PROGRESS LOG HISTORY ===\n' +
      logHeaders.join(',') + '\n' +
      logRows.map(e => e.join(',')).join('\n')
    );

  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute('href', csvContent);
  downloadAnchor.setAttribute(
    'download',
    `progress_tracker_data_${new Date().toISOString().split('T')[0]}.csv`
  );
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/**
 * Validate imported JSON backup content
 */
export function parseImportJSON(jsonText: string): { goals: Goal[]; logs: ProgressLog[] } {
  const parsed = JSON.parse(jsonText);

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON format.');
  }

  const goals = Array.isArray(parsed.goals) ? parsed.goals : [];
  const logs = Array.isArray(parsed.logs) ? parsed.logs : [];

  // Basic validation of goals
  for (const g of goals) {
    if (!g.id || !g.title || typeof g.targetValue !== 'number') {
      throw new Error('Imported data contains invalid Goal objects.');
    }
  }

  return { goals, logs };
}
