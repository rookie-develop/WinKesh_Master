export type Level = 'Beginner' | 'Intermediate' | 'Advanced';
export type Category = 'Basic' | 'File Explorer' | 'Text Editing' | 'System' | 'Browser' | 'Windows Key';

export interface Shortcut {
  id: string;
  keys: string[];
  description: string;
  category: Category;
  level: Level;
}

export const shortcuts: Shortcut[] = [
  // Beginner - Basic
  { id: '1', keys: ['Ctrl', 'C'], description: 'Copy selected item', category: 'Basic', level: 'Beginner' },
  { id: '2', keys: ['Ctrl', 'V'], description: 'Paste selected item', category: 'Basic', level: 'Beginner' },
  { id: '3', keys: ['Ctrl', 'X'], description: 'Cut selected item', category: 'Basic', level: 'Beginner' },
  { id: '4', keys: ['Ctrl', 'Z'], description: 'Undo an action', category: 'Basic', level: 'Beginner' },
  { id: '5', keys: ['Ctrl', 'Y'], description: 'Redo an action', category: 'Basic', level: 'Beginner' },
  { id: '6', keys: ['Ctrl', 'A'], description: 'Select all items', category: 'Basic', level: 'Beginner' },
  { id: '7', keys: ['Ctrl', 'S'], description: 'Save current file', category: 'Basic', level: 'Beginner' },
  { id: '8', keys: ['Ctrl', 'P'], description: 'Print current page/file', category: 'Basic', level: 'Beginner' },
  { id: '9', keys: ['Alt', 'Tab'], description: 'Switch between open apps', category: 'Basic', level: 'Beginner' },
  { id: '10', keys: ['Alt', 'F4'], description: 'Close active item or app', category: 'Basic', level: 'Beginner' },

  // Beginner - Windows Key
  { id: '11', keys: ['Win'], description: 'Open or close Start menu', category: 'Windows Key', level: 'Beginner' },
  { id: '12', keys: ['Win', 'D'], description: 'Display and hide the desktop', category: 'Windows Key', level: 'Beginner' },
  { id: '13', keys: ['Win', 'E'], description: 'Open File Explorer', category: 'Windows Key', level: 'Beginner' },
  { id: '14', keys: ['Win', 'L'], description: 'Lock your PC', category: 'Windows Key', level: 'Beginner' },

  // Intermediate - File Explorer
  { id: '15', keys: ['Alt', 'D'], description: 'Select the address bar', category: 'File Explorer', level: 'Intermediate' },
  { id: '16', keys: ['Ctrl', 'E'], description: 'Select the search box', category: 'File Explorer', level: 'Intermediate' },
  { id: '17', keys: ['Ctrl', 'N'], description: 'Open a new window', category: 'File Explorer', level: 'Intermediate' },
  { id: '18', keys: ['Ctrl', 'W'], description: 'Close the current window', category: 'File Explorer', level: 'Intermediate' },
  { id: '19', keys: ['Ctrl', 'Shift', 'N'], description: 'Create a new folder', category: 'File Explorer', level: 'Intermediate' },
  { id: '20', keys: ['Num Lock', '*'], description: 'Display all subfolders under the selected folder', category: 'File Explorer', level: 'Intermediate' },

  // Intermediate - Text Editing
  { id: '21', keys: ['Ctrl', 'Right Arrow'], description: 'Move cursor to beginning of next word', category: 'Text Editing', level: 'Intermediate' },
  { id: '22', keys: ['Ctrl', 'Left Arrow'], description: 'Move cursor to beginning of previous word', category: 'Text Editing', level: 'Intermediate' },
  { id: '23', keys: ['Ctrl', 'Down Arrow'], description: 'Move cursor to beginning of next paragraph', category: 'Text Editing', level: 'Intermediate' },
  { id: '24', keys: ['Ctrl', 'Up Arrow'], description: 'Move cursor to beginning of previous paragraph', category: 'Text Editing', level: 'Intermediate' },
  { id: '25', keys: ['Ctrl', 'Shift', 'Arrow'], description: 'Select a block of text', category: 'Text Editing', level: 'Intermediate' },

  // Advanced - System
  { id: '26', keys: ['Win', 'Ctrl', 'D'], description: 'Add a virtual desktop', category: 'System', level: 'Advanced' },
  { id: '27', keys: ['Win', 'Ctrl', 'Left Arrow'], description: 'Switch between virtual desktops on the left', category: 'System', level: 'Advanced' },
  { id: '28', keys: ['Win', 'Ctrl', 'Right Arrow'], description: 'Switch between virtual desktops on the right', category: 'System', level: 'Advanced' },
  { id: '29', keys: ['Win', 'Ctrl', 'F4'], description: 'Close the virtual desktop you\'re using', category: 'System', level: 'Advanced' },
  { id: '30', keys: ['Win', 'Pause'], description: 'Display System Properties dialog box', category: 'System', level: 'Advanced' },
  { id: '31', keys: ['Win', 'Shift', 'S'], description: 'Take a screenshot of part of your screen', category: 'System', level: 'Advanced' },
  { id: '32', keys: ['Win', 'V'], description: 'Open the clipboard history', category: 'System', level: 'Advanced' },
  { id: '33', keys: ['Win', 'Period (.)'], description: 'Open emoji panel', category: 'System', level: 'Advanced' },

  // Browser
  { id: '34', keys: ['Ctrl', 'T'], description: 'Open a new tab', category: 'Browser', level: 'Beginner' },
  { id: '35', keys: ['Ctrl', 'Shift', 'T'], description: 'Reopen the last closed tab', category: 'Browser', level: 'Intermediate' },
  { id: '36', keys: ['Ctrl', 'L'], description: 'Select the URL bar', category: 'Browser', level: 'Beginner' },
  { id: '37', keys: ['Ctrl', 'Shift', 'N'], description: 'Open Incognito window', category: 'Browser', level: 'Intermediate' },
  { id: '38', keys: ['Ctrl', 'Tab'], description: 'Switch to next tab', category: 'Browser', level: 'Beginner' },
  { id: '39', keys: ['Ctrl', 'Shift', 'Tab'], description: 'Switch to previous tab', category: 'Browser', level: 'Intermediate' },
];
