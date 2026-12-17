export interface ChangelogEntry {
  version: string;
  date: string;
  changes: ChangeEntry[];
}

export interface ChangeEntry {
  type: 'UI' | 'Backend';
  text: string;
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.0.5',
    date: '2026-12-17',
    changes: [
      { type: 'UI', text: 'Fixed bug in Cocktail Builder import'}
    ]
  },
  {
    version: '1.0.4',
    date: '2026-11-17',
    changes: [
      { type: 'UI', text: 'Added a "Design - Assay" tab on Plate Designer to read existing templates (instead of starting from scratch) and record metadata in new templates'},
      { type: 'UI', text: 'Further improvements to UI while zooming at default Windows resolutions (150% on 1080p)' },
      { type: 'Backend', text: 'Fixed bug with non-square matrix combinations not allocating all wells appropriately (e.g., 5x20 instead of 10x10)'},
      { type: 'Backend', text: 'Fixed bug in Plate Designer when removing patterns already on a plate'}
    ]
  },
  {
    version: '1.0.3',
    date: '2026-09-30',
    changes: [
      { type: 'UI', text: 'Reorganized Echo Transfer input form for better clarity'},
      { type: 'UI', text: 'Added a "Fixed DMSO" option to keep DMSO constant between assay runs' },
      { type: 'Backend', text: 'When DMSO normalization volumes are higher than listed max transfer volumes, they will be chunked to max transfer volume (slightly more accuracy than one bulk transfer)'},
      { type: 'Backend', text: 'Fixed bug if intermediate backfill is less than assumed intermediate plate dead volume'}
    ]
  },
  {
    version: '1.0.2',
    date: '2026-09-18',
    changes: [
      { type: 'Backend', text: 'Fixed Plate Designer bugs selecting wells with different sized plates, and edge case deleting a pattern after changing plate size' },
      { type: 'UI', text: 'Changed default option for "Split Output CSVs" to "False"' },
      { type: 'UI', text: 'Changed font scaling based on window size to account for Windows default 150% scaling' }
    ]
  },
  {
    version: '1.0.1',
    date: '2026-09-03',
    changes: [
      { type: 'Backend', text: 'Refactor precalculator class to pull functions into utils file instead of living on class' },
      { type: 'Backend', text: 'Implemented saving dead volumes on plate object instead of precalculator object' },
      { type: 'UI', text: 'Plate types configurable in preferences popup' },
      { type: 'UI', text: 'Preferences reset now only restores selected category to default values, not all preferences' },
      { type: 'UI', text: 'Added changelog plus alert' }
    ]
  },
  {
    version: '1.0.0',
    date: '2026-08-25',
    changes: [
      { type: 'UI', text: 'Added combinations editable from designer interface, changed to Combination-N notation' },
      { type: 'UI', text: 'Added Cocktail Builder tool for volume-based arbitrary combinations' },
      { type: 'Backend', text: 'Added endpoint test suite checking final transfer list files against known good copies' },
      { type: 'Backend', text: 'Fixed bug in intermediate conc generation when solvent limit is very high' }
    ]
  },
  {
    version: '0.9.0',
    date: '2026-07-01',
    changes: [
      { type: 'Backend', text: 'Changed to use HTML Canvas for plate view everywhere' },
      { type: 'Backend', text: 'Updated README' },
      { type: 'UI', text: 'Added transfer settings to form in Transfer Calculator' },
      { type: 'UI', text: 'Import/Export reformat schemes in Plate Reformat' }
    ]
  },
  {
    version: '0.8.9',
    date: '2026-04-21',
    changes: [
      { type: 'UI', text: 'Added destination map download in Transfer Calculator' }
    ]
  }
];