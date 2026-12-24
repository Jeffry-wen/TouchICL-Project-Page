window.TOUCHICL = {
  "real": [
    {
      "id": "gear-05",
      "title": "Gear assembly",
      "robot": "RealMan",
      "category": "Gear assembly",
      "description": "The gripper adjusts the gray gear over the center peg, then lowers it beside the white gear.",
      "speed": 8,
      "src": "media/real/gear-05.mp4",
      "poster": "media/real/gear-05.jpg",
      "duration": 19.959,
      "outcome": "Success",
      "views": {
        "wrist": {
          "src": "media/real/gear-05-wrist.mp4",
          "poster": "media/real/gear-05-wrist.jpg"
        },
        "left": {
          "src": "media/real/gear-05-left.mp4",
          "poster": "media/real/gear-05-left.jpg"
        },
        "right": {
          "src": "media/real/gear-05-right.mp4",
          "poster": "media/real/gear-05-right.jpg"
        }
      },
      "recovery": {
        "id": "gear-05",
        "title": "Realign a tilted gear",
        "issue": "The gear catches on the middle peg.",
        "action": "The gripper backs off, levels the gear and adjusts its angle.",
        "outcome": "The teeth mesh and the gripper releases.",
        "trigger": 11.958,
        "recoveryStart": 12.125,
        "recoveryEnd": 13.708,
        "type": "Tactile alert"
      },
      "skills": [
        {
          "start": 12.125,
          "end": 13.708,
          "name": "Align bore with peg"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Gear assembly",
          "kind": "run"
        },
        {
          "at": 11.958,
          "header": "Tactile alert",
          "text": "Realigning the gear",
          "kind": "adjust"
        },
        {
          "at": 13.958,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 19.209,
          "header": "Complete",
          "text": "Gear seated",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/gear-05.mp4",
        "poster": "media/real/insets/gear-05.jpg"
      }
    },
    {
      "id": "unlock-02",
      "title": "Key extraction",
      "robot": "RealMan",
      "category": "Key unlocking",
      "description": "The wrist turns through half a revolution before lifting the key clear of the cylinder.",
      "speed": 8,
      "src": "media/real/unlock-02.mp4",
      "poster": "media/real/unlock-02.jpg",
      "duration": 16.834,
      "outcome": "Success",
      "views": {
        "wrist": {
          "src": "media/real/unlock-02-wrist.mp4",
          "poster": "media/real/unlock-02-wrist.jpg"
        },
        "left": {
          "src": "media/real/unlock-02-left.mp4",
          "poster": "media/real/unlock-02-left.jpg"
        },
        "right": {
          "src": "media/real/unlock-02-right.mp4",
          "poster": "media/real/unlock-02-right.jpg"
        }
      },
      "skills": [],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 16.084,
          "header": "Complete",
          "text": "Key removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/unlock-02.mp4",
        "poster": "media/real/insets/unlock-02.jpg"
      }
    },
    {
      "id": "board-01",
      "title": "Whiteboard erasing",
      "robot": "RealMan",
      "category": "Whiteboard erasing",
      "description": "The arm picks up the eraser, wipes away the lettering and returns the eraser to the table.",
      "speed": 8,
      "src": "media/real/board-01.mp4",
      "poster": "media/real/board-01.jpg",
      "duration": 34.959,
      "outcome": "Success",
      "views": {
        "wrist": {
          "src": "media/real/board-01-wrist.mp4",
          "poster": "media/real/board-01-wrist.jpg"
        },
        "left": {
          "src": "media/real/board-01-left.mp4",
          "poster": "media/real/board-01-left.jpg"
        },
        "right": {
          "src": "media/real/board-01-right.mp4",
          "poster": "media/real/board-01-right.jpg"
        }
      },
      "recovery": {
        "id": "board-01",
        "title": "Secure the eraser",
        "issue": "Contact changes as the gripper picks up the eraser.",
        "action": "A short test lift confirms the eraser is moving with the fingers.",
        "outcome": "The arm wipes the writing from the board.",
        "trigger": 6.917,
        "recoveryStart": 7.083,
        "recoveryEnd": 7.792,
        "type": "Tactile alert"
      },
      "skills": [
        {
          "start": 7.083,
          "end": 7.792,
          "name": "Verify load transfer"
        },
        {
          "start": 16.583,
          "end": 17.042,
          "name": "Unload blocked contact"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Board wiping",
          "kind": "run"
        },
        {
          "at": 6.917,
          "header": "Tactile alert",
          "text": "Testing the lift",
          "kind": "adjust"
        },
        {
          "at": 8.417,
          "header": "Resuming",
          "text": "Eraser pickup",
          "kind": "run"
        },
        {
          "at": 12,
          "header": "In progress",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 16.417,
          "header": "Force limit",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 17.917,
          "header": "Resuming",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 34.209,
          "header": "Complete",
          "text": "Writing cleared",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/board-01.mp4",
        "poster": "media/real/insets/board-01.jpg"
      }
    },
    {
      "id": "gear-06",
      "title": "Meshing gear teeth",
      "robot": "RealMan",
      "category": "Gear assembly",
      "description": "The arm makes several small adjustments until the teeth of both gears mesh.",
      "speed": 8,
      "src": "media/real/gear-06.mp4",
      "poster": "media/real/gear-06.jpg",
      "duration": 27.375,
      "outcome": "Success",
      "views": {
        "wrist": {
          "src": "media/real/gear-06-wrist.mp4",
          "poster": "media/real/gear-06-wrist.jpg"
        },
        "left": {
          "src": "media/real/gear-06-left.mp4",
          "poster": "media/real/gear-06-left.jpg"
        },
        "right": {
          "src": "media/real/gear-06-right.mp4",
          "poster": "media/real/gear-06-right.jpg"
        }
      },
      "recovery": {
        "id": "gear-06",
        "title": "Meshing stubborn teeth",
        "issue": "The gray gear stops on the teeth of its neighbor.",
        "action": "The robot lifts the gear slightly and changes its angle.",
        "outcome": "The two gears settle side by side.",
        "trigger": 13.75,
        "recoveryStart": 13.917,
        "recoveryEnd": 15.125,
        "type": "Force limit"
      },
      "skills": [
        {
          "start": 11.75,
          "end": 12.875,
          "name": "Unload blocked contact"
        },
        {
          "start": 13.917,
          "end": 15.125,
          "name": "Align bore with peg"
        },
        {
          "start": 17.25,
          "end": 18.375,
          "name": "Align gear teeth"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Gear assembly",
          "kind": "run"
        },
        {
          "at": 11.625,
          "header": "Force limit",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 13.125,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 13.75,
          "header": "Force limit",
          "text": "Realigning the gear",
          "kind": "adjust"
        },
        {
          "at": 15.375,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 17.125,
          "header": "Force limit",
          "text": "Adjusting tooth angle",
          "kind": "adjust"
        },
        {
          "at": 18.625,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 26.625,
          "header": "Complete",
          "text": "Gear seated",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/gear-06.mp4",
        "poster": "media/real/insets/gear-06.jpg"
      }
    },
    {
      "id": "unlock-04",
      "title": "Recovering a turn",
      "robot": "RealMan",
      "category": "Key unlocking",
      "description": "After meeting resistance, the arm adjusts its grip on the turn and pulls the key free.",
      "speed": 8,
      "src": "media/real/unlock-04.mp4",
      "poster": "media/real/unlock-04.jpg",
      "duration": 34.5,
      "outcome": "Success",
      "views": {
        "wrist": {
          "src": "media/real/unlock-04-wrist.mp4",
          "poster": "media/real/unlock-04-wrist.jpg"
        },
        "left": {
          "src": "media/real/unlock-04-left.mp4",
          "poster": "media/real/unlock-04-left.jpg"
        },
        "right": {
          "src": "media/real/unlock-04-right.mp4",
          "poster": "media/real/unlock-04-right.jpg"
        }
      },
      "recovery": {
        "id": "unlock-04",
        "title": "Free a stuck key",
        "issue": "The key resists the turn.",
        "action": "The wrist backs off slightly and tries a short pull.",
        "outcome": "The gripper turns again and extracts the key.",
        "trigger": 7.708,
        "recoveryStart": 7.875,
        "recoveryEnd": 9.625,
        "type": "Force limit"
      },
      "skills": [
        {
          "start": 7.208,
          "end": 7.5,
          "name": "Preserve engagement"
        },
        {
          "start": 7.875,
          "end": 9.625,
          "name": "Unload rotation"
        },
        {
          "start": 13.417,
          "end": 13.667,
          "name": "Unload rotation"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 7.042,
          "header": "Force limit",
          "text": "Keeping the key seated",
          "kind": "adjust"
        },
        {
          "at": 7.708,
          "header": "Force limit",
          "text": "Easing the twist",
          "kind": "adjust"
        },
        {
          "at": 9.875,
          "header": "Resuming",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 13.25,
          "header": "Force limit",
          "text": "Easing the twist",
          "kind": "adjust"
        },
        {
          "at": 14.75,
          "header": "Resuming",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 33.75,
          "header": "Complete",
          "text": "Key removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/unlock-04.mp4",
        "poster": "media/real/insets/unlock-04.jpg"
      }
    },
    {
      "id": "gear-03",
      "title": "Centering a gear",
      "robot": "RealMan",
      "category": "Gear assembly",
      "description": "The gripper centers the bore over the peg and releases the gear in place.",
      "speed": 8,
      "src": "media/real/gear-03.mp4",
      "poster": "media/real/gear-03.jpg",
      "duration": 21.292,
      "outcome": "Success",
      "recovery": {
        "id": "gear-03",
        "title": "Center the hub",
        "issue": "The hub is off center as it meets the peg.",
        "action": "The arm lifts the gear and shifts it sideways before descending.",
        "outcome": "The gear slides onto the peg.",
        "trigger": 12.792,
        "recoveryStart": 12.875,
        "recoveryEnd": 14.625,
        "type": "Force limit"
      },
      "skills": [
        {
          "start": 12.875,
          "end": 14.625,
          "name": "Align bore with peg"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Gear assembly",
          "kind": "run"
        },
        {
          "at": 12.792,
          "header": "Force limit",
          "text": "Realigning the gear",
          "kind": "adjust"
        },
        {
          "at": 14.875,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 20.542,
          "header": "Complete",
          "text": "Gear seated",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/gear-03.mp4",
        "poster": "media/real/insets/gear-03.jpg"
      }
    },
    {
      "id": "unlock-01",
      "title": "Turning a key",
      "robot": "RealMan",
      "category": "Key unlocking",
      "description": "A close view of the gripper closing on the key, turning it and lifting it free.",
      "speed": 8,
      "src": "media/real/unlock-01.mp4",
      "poster": "media/real/unlock-01.jpg",
      "duration": 19.584,
      "outcome": "Success",
      "skills": [],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 18.834,
          "header": "Complete",
          "text": "Key removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/unlock-01.mp4",
        "poster": "media/real/insets/unlock-01.jpg"
      }
    },
    {
      "id": "gear-07",
      "title": "Seating a gear",
      "robot": "RealMan",
      "category": "Gear assembly",
      "description": "The gear slides down the middle peg and stays in place as the fingers open.",
      "speed": 8,
      "src": "media/real/gear-07.mp4",
      "poster": "media/real/gear-07.jpg",
      "duration": 23.334,
      "outcome": "Success",
      "recovery": {
        "id": "gear-07",
        "title": "Adjust the tooth angle",
        "issue": "The gear stops partway down the peg.",
        "action": "The wrist makes a small turn before the gripper lowers the gear.",
        "outcome": "The gray gear seats beside the white one.",
        "trigger": 14.583,
        "recoveryStart": 14.75,
        "recoveryEnd": 16.792,
        "type": "Force limit"
      },
      "skills": [
        {
          "start": 14.75,
          "end": 16.792,
          "name": "Align bore with peg"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Gear assembly",
          "kind": "run"
        },
        {
          "at": 14.583,
          "header": "Force limit",
          "text": "Realigning the gear",
          "kind": "adjust"
        },
        {
          "at": 17.042,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 22.584,
          "header": "Complete",
          "text": "Gear seated",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/gear-07.mp4",
        "poster": "media/real/insets/gear-07.jpg"
      }
    },
    {
      "id": "unlock-05",
      "title": "Freeing a key",
      "robot": "RealMan",
      "category": "Key unlocking",
      "description": "The arm pauses during rotation, resumes the turn and withdraws the key.",
      "speed": 8,
      "src": "media/real/unlock-05.mp4",
      "poster": "media/real/unlock-05.jpg",
      "duration": 37.125,
      "outcome": "Success",
      "recovery": {
        "id": "unlock-05",
        "title": "Release the twist",
        "issue": "The key resists extraction.",
        "action": "The wrist reverses a small part of the turn before lifting.",
        "outcome": "The key comes free.",
        "trigger": 7.708,
        "recoveryStart": 7.833,
        "recoveryEnd": 9.667,
        "type": "Force limit"
      },
      "skills": [
        {
          "start": 7.833,
          "end": 9.667,
          "name": "Unload rotation"
        },
        {
          "start": 14.333,
          "end": 14.542,
          "name": "Preserve engagement"
        },
        {
          "start": 15.542,
          "end": 17.417,
          "name": "Unload rotation"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 7.708,
          "header": "Force limit",
          "text": "Easing the twist",
          "kind": "adjust"
        },
        {
          "at": 9.917,
          "header": "Resuming",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 14.125,
          "header": "Force limit",
          "text": "Keeping the key seated",
          "kind": "adjust"
        },
        {
          "at": 15.417,
          "header": "Force limit",
          "text": "Easing the twist",
          "kind": "adjust"
        },
        {
          "at": 17.667,
          "header": "Resuming",
          "text": "Key extraction",
          "kind": "run"
        },
        {
          "at": 36.375,
          "header": "Complete",
          "text": "Key removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/unlock-05.mp4",
        "poster": "media/real/insets/unlock-05.jpg"
      }
    },
    {
      "id": "gear-08",
      "title": "Checking the fit",
      "robot": "RealMan",
      "category": "Gear assembly",
      "description": "The gripper settles the gear against its neighbor and withdraws.",
      "speed": 8,
      "src": "media/real/gear-08.mp4",
      "poster": "media/real/gear-08.jpg",
      "duration": 32.042,
      "outcome": "Success",
      "recovery": {
        "id": "gear-08",
        "title": "Recenter the grip",
        "issue": "One finger makes contact before the other.",
        "action": "The gripper retreats and opens again to clear the hub.",
        "outcome": "The gripper secures the gear and fits it onto the peg.",
        "trigger": 6.875,
        "recoveryStart": 7.042,
        "recoveryEnd": 7.833,
        "type": "Force limit"
      },
      "skills": [
        {
          "start": 7.042,
          "end": 7.833,
          "name": "Unload blocked contact"
        },
        {
          "start": 17.708,
          "end": 19.75,
          "name": "Align bore with peg"
        },
        {
          "start": 23.875,
          "end": 25.0,
          "name": "Verify gear seating"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Gear assembly",
          "kind": "run"
        },
        {
          "at": 6.875,
          "header": "Force limit",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 8.375,
          "header": "Resuming",
          "text": "Gear pickup",
          "kind": "run"
        },
        {
          "at": 17.542,
          "header": "Force limit",
          "text": "Realigning the gear",
          "kind": "adjust"
        },
        {
          "at": 20.0,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 23.708,
          "header": "Force limit",
          "text": "Checking the fit",
          "kind": "adjust"
        },
        {
          "at": 25.25,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 31.292,
          "header": "Complete",
          "text": "Gear seated",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/gear-08.mp4",
        "poster": "media/real/insets/gear-08.jpg"
      }
    },
    {
      "id": "gear-02",
      "title": "Gear pickup and insertion",
      "robot": "RealMan",
      "category": "Gear assembly",
      "description": "The fingers reopen around the gray gear, grip it again and lower it onto the center peg.",
      "speed": 8,
      "src": "media/real/tr-gear-02.mp4",
      "poster": "media/real/tr-gear-02.jpg",
      "duration": 28.333,
      "outcome": "Success",
      "skills": [
        {
          "start": 2.9,
          "end": 4.9,
          "name": "Unload blocked contact",
          "approximate": true
        },
        {
          "start": 6.0,
          "end": 7.4,
          "name": "Unload blocked contact",
          "approximate": true
        },
        {
          "start": 20.9,
          "end": 22.4,
          "name": "Align gear teeth",
          "approximate": true
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Gear assembly",
          "kind": "run"
        },
        {
          "at": 2.9,
          "header": "Adjustment",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 5.15,
          "header": "Resuming",
          "text": "Gear pickup",
          "kind": "run"
        },
        {
          "at": 6.0,
          "header": "Adjustment",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 7.65,
          "header": "Resuming",
          "text": "Gear pickup",
          "kind": "run"
        },
        {
          "at": 20.9,
          "header": "Adjustment",
          "text": "Adjusting tooth angle",
          "kind": "adjust"
        },
        {
          "at": 22.65,
          "header": "Resuming",
          "text": "Gear alignment",
          "kind": "run"
        },
        {
          "at": 27.583,
          "header": "Complete",
          "text": "Gear seated",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/tr-gear-02.mp4",
        "poster": "media/real/insets/tr-gear-02.jpg",
        "stills": true
      }
    },
    {
      "id": "board-02",
      "title": "Testing the grip",
      "robot": "RealMan",
      "category": "Whiteboard erasing",
      "description": "The arm eases the load and tests the return stroke.",
      "speed": 8,
      "recovery": {
        "id": "board-02",
        "title": "Change direction",
        "issue": "Contact changes at the end of a stroke.",
        "action": "The arm eases the load and tests the return stroke.",
        "outcome": "The robot clears the writing and returns the eraser.",
        "trigger": 29.625,
        "type": "Tactile alert",
        "recoveryStart": 29.792,
        "recoveryEnd": 30.292
      },
      "src": "media/real/board-ours-02.mp4",
      "poster": "media/real/board-ours-02.jpg",
      "outcome": "Success",
      "duration": 55.833,
      "skills": [
        {
          "start": 5.667,
          "end": 6.0,
          "name": "Verify load transfer"
        },
        {
          "start": 6.417,
          "end": 6.833,
          "name": "Verify load transfer"
        },
        {
          "start": 10.875,
          "end": 11.292,
          "name": "Unload blocked contact"
        },
        {
          "start": 11.625,
          "end": 12.0,
          "name": "Check eraser contact"
        },
        {
          "start": 29.792,
          "end": 30.292,
          "name": "Test return stroke"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Board wiping",
          "kind": "run"
        },
        {
          "at": 5.5,
          "header": "Force limit",
          "text": "Testing the lift",
          "kind": "adjust"
        },
        {
          "at": 6.25,
          "header": "Force limit",
          "text": "Testing the lift",
          "kind": "adjust"
        },
        {
          "at": 7.75,
          "header": "Resuming",
          "text": "Eraser pickup",
          "kind": "run"
        },
        {
          "at": 10.708,
          "header": "Force limit",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 11.5,
          "header": "Force limit",
          "text": "Checking contact",
          "kind": "adjust"
        },
        {
          "at": 13.0,
          "header": "Resuming",
          "text": "Eraser pickup",
          "kind": "run"
        },
        {
          "at": 22,
          "header": "In progress",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 29.625,
          "header": "Tactile alert",
          "text": "Reversing the stroke",
          "kind": "adjust"
        },
        {
          "at": 31.125,
          "header": "Resuming",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 55.083,
          "header": "Complete",
          "text": "Writing cleared",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/board-ours-02.mp4",
        "poster": "media/real/insets/board-ours-02.jpg"
      }
    },
    {
      "id": "board-03",
      "title": "Keeping the eraser flat",
      "robot": "RealMan",
      "category": "Whiteboard erasing",
      "description": "The arm probes a short distance to the left.",
      "speed": 8,
      "recovery": {
        "id": "board-03",
        "title": "Check eraser travel",
        "issue": "Contact changes during wiping.",
        "action": "The arm probes a short distance to the left.",
        "outcome": "The robot clears the writing and returns the eraser.",
        "trigger": 14.458,
        "type": "Tactile alert",
        "recoveryStart": 14.542,
        "recoveryEnd": 15.25
      },
      "src": "media/real/board-ours-03.mp4",
      "poster": "media/real/board-ours-03.jpg",
      "outcome": "Success",
      "duration": 35.667,
      "skills": [
        {
          "start": 14.542,
          "end": 15.25,
          "name": "Check eraser contact"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Board wiping",
          "kind": "run"
        },
        {
          "at": 13,
          "header": "In progress",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 14.458,
          "header": "Tactile alert",
          "text": "Checking contact",
          "kind": "adjust"
        },
        {
          "at": 15.958,
          "header": "Resuming",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 34.917,
          "header": "Complete",
          "text": "Writing cleared",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/board-ours-03.mp4",
        "poster": "media/real/insets/board-ours-03.jpg"
      }
    },
    {
      "id": "board-04",
      "title": "Lifting to relieve pressure",
      "robot": "RealMan",
      "category": "Whiteboard erasing",
      "description": "A short lift relieves pressure on the board.",
      "speed": 8,
      "recovery": {
        "id": "board-04",
        "title": "Ease the grip load",
        "issue": "The fingers spread under load.",
        "action": "A short lift relieves pressure on the board.",
        "outcome": "The robot clears the writing and returns the eraser.",
        "trigger": 14.167,
        "type": "Grip opening",
        "recoveryStart": 14.333,
        "recoveryEnd": 14.583
      },
      "src": "media/real/board-ours-04.mp4",
      "poster": "media/real/board-ours-04.jpg",
      "outcome": "Success",
      "duration": 30.0,
      "skills": [
        {
          "start": 14.333,
          "end": 14.583,
          "name": "Check eraser contact"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Board wiping",
          "kind": "run"
        },
        {
          "at": 12,
          "header": "In progress",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 14.167,
          "header": "Grip opens",
          "text": "Checking contact",
          "kind": "adjust"
        },
        {
          "at": 15.667,
          "header": "Resuming",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 29.25,
          "header": "Complete",
          "text": "Writing cleared",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/board-ours-04.mp4",
        "poster": "media/real/insets/board-ours-04.jpg"
      }
    },
    {
      "id": "board-05",
      "title": "Lifting the eraser to reduce pressure",
      "robot": "RealMan",
      "category": "Whiteboard erasing",
      "description": "TouchICL raises the eraser slightly before resuming.",
      "speed": 8,
      "recovery": {
        "id": "board-05",
        "title": "Back off under load",
        "issue": "The grip opens as pressure rises.",
        "action": "TouchICL raises the eraser slightly before resuming.",
        "outcome": "The robot clears the writing and returns the eraser.",
        "trigger": 16.458,
        "type": "Grip opening",
        "recoveryStart": 16.625,
        "recoveryEnd": 16.875
      },
      "src": "media/real/board-ours-05.mp4",
      "poster": "media/real/board-ours-05.jpg",
      "outcome": "Success",
      "duration": 36.75,
      "skills": [
        {
          "start": 9.458,
          "end": 10.375,
          "name": "Unload blocked contact"
        },
        {
          "start": 16.625,
          "end": 16.875,
          "name": "Relieve pressure"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Board wiping",
          "kind": "run"
        },
        {
          "at": 9.292,
          "header": "Force limit",
          "text": "Backing off",
          "kind": "adjust"
        },
        {
          "at": 10.792,
          "header": "Resuming",
          "text": "Eraser pickup",
          "kind": "run"
        },
        {
          "at": 14,
          "header": "In progress",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 16.458,
          "header": "Grip opens",
          "text": "Lifting slightly",
          "kind": "adjust"
        },
        {
          "at": 17.958,
          "header": "Resuming",
          "text": "Wiping the board",
          "kind": "run"
        },
        {
          "at": 36.0,
          "header": "Complete",
          "text": "Writing cleared",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/board-ours-05.mp4",
        "poster": "media/real/insets/board-ours-05.jpg"
      }
    },
    {
      "id": "plate-01",
      "title": "Lifting the cloth after a force stop",
      "robot": "RealMan",
      "category": "Plate wiping",
      "description": "The gripper reverses a short distance and lifts the fold.",
      "speed": 8,
      "recovery": {
        "id": "plate-01",
        "title": "Lift after a force stop",
        "issue": "The sweep stops as the load reaches the force limit.",
        "action": "The gripper reverses a short distance and lifts the fold.",
        "outcome": "The exposed plate is clear. The gripper puts the cloth back on the mat.",
        "trigger": 22.583,
        "type": "Force limit",
        "recoveryStart": 22.958,
        "recoveryEnd": 26.583
      },
      "src": "media/real/plate-01-wrist.mp4",
      "poster": "media/real/plate-01-wrist.jpg",
      "view": "Wrist",
      "outcome": "Success",
      "duration": 33.875,
      "skills": [
        {
          "start": 22.958,
          "end": 26.583,
          "name": "Relieve pressure and lift"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Picking up the cloth",
          "kind": "run"
        },
        {
          "at": 4.875,
          "header": "In progress",
          "text": "Lifting the cloth",
          "kind": "run"
        },
        {
          "at": 10.75,
          "header": "In progress",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 15.625,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 17.5,
          "header": "In progress",
          "text": "Wiping again",
          "kind": "run"
        },
        {
          "at": 22.583,
          "header": "Force limit",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 26.583,
          "header": "Resuming",
          "text": "Moving the cloth aside",
          "kind": "run"
        },
        {
          "at": 26.917,
          "header": "In progress",
          "text": "Returning the cloth",
          "kind": "run"
        },
        {
          "at": 32.792,
          "header": "Complete",
          "text": "Ink removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/plate-01.mp4",
        "poster": "media/real/insets/plate-01.jpg",
        "view": "External"
      },
      "views": {
        "front": {
          "src": "media/real/plate-01.mp4",
          "poster": "media/real/plate-01.jpg"
        },
        "left": {
          "src": "media/real/plate-01-left.mp4",
          "poster": "media/real/plate-01-left.jpg"
        },
        "right": {
          "src": "media/real/plate-01-right.mp4",
          "poster": "media/real/plate-01-right.jpg"
        }
      }
    },
    {
      "id": "plate-02",
      "title": "Testing a new fold",
      "robot": "RealMan",
      "category": "Plate wiping",
      "description": "The gripper lifts twice in small increments to check that the cloth follows.",
      "speed": 8,
      "recovery": {
        "id": "plate-02",
        "title": "Test the grip on a new fold",
        "issue": "A tactile alert interrupts the grasp before the test lift.",
        "action": "The gripper lifts twice in small increments to check that the cloth follows.",
        "outcome": "A thicker fold sweeps the remaining ink away.",
        "trigger": 33.667,
        "type": "Tactile alert",
        "recoveryStart": 34.042,
        "recoveryEnd": 36.583
      },
      "src": "media/real/plate-02-wrist.mp4",
      "poster": "media/real/plate-02-wrist.jpg",
      "view": "Wrist",
      "outcome": "Success",
      "duration": 55.125,
      "skills": [
        {
          "start": 18.125,
          "end": 19.875,
          "name": "Back away from the rim"
        },
        {
          "start": 34.042,
          "end": 36.583,
          "name": "Test the grip on the fold"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Picking up the cloth",
          "kind": "run"
        },
        {
          "at": 4.208,
          "header": "In progress",
          "text": "Lifting the cloth",
          "kind": "run"
        },
        {
          "at": 11.375,
          "header": "In progress",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 17.792,
          "header": "Tactile alert",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 19.875,
          "header": "Resuming",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 20.208,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 26.625,
          "header": "In progress",
          "text": "Grasping a new fold",
          "kind": "run"
        },
        {
          "at": 33.667,
          "header": "Tactile alert",
          "text": "Checking the grip",
          "kind": "adjust"
        },
        {
          "at": 36.583,
          "header": "Resuming",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 36.917,
          "header": "In progress",
          "text": "Positioning the fold",
          "kind": "run"
        },
        {
          "at": 38.583,
          "header": "In progress",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 40.5,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 43.5,
          "header": "In progress",
          "text": "Wiping again",
          "kind": "run"
        },
        {
          "at": 51.208,
          "header": "In progress",
          "text": "Exposing the plate",
          "kind": "run"
        },
        {
          "at": 54.042,
          "header": "Complete",
          "text": "Ink removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/plate-02.mp4",
        "poster": "media/real/insets/plate-02.jpg",
        "view": "External"
      },
      "views": {
        "front": {
          "src": "media/real/plate-02.mp4",
          "poster": "media/real/plate-02.jpg"
        },
        "left": {
          "src": "media/real/plate-02-left.mp4",
          "poster": "media/real/plate-02-left.jpg"
        },
        "right": {
          "src": "media/real/plate-02-right.mp4",
          "poster": "media/real/plate-02-right.jpg"
        }
      }
    },
    {
      "id": "plate-03",
      "title": "Wiping across the remaining strokes",
      "robot": "RealMan",
      "category": "Plate wiping",
      "description": "The gripper rises slightly and sweeps left while holding the fold.",
      "speed": 8,
      "recovery": {
        "id": "plate-03",
        "title": "Ease pressure before sweeping",
        "issue": "A tactile alert interrupts the descent onto the plate.",
        "action": "The gripper rises slightly and sweeps left while holding the fold.",
        "outcome": "Another pass removes the last black strokes.",
        "trigger": 9.292,
        "type": "Tactile alert",
        "recoveryStart": 9.625,
        "recoveryEnd": 11.375
      },
      "src": "media/real/plate-03-wrist.mp4",
      "poster": "media/real/plate-03-wrist.jpg",
      "view": "Wrist",
      "outcome": "Success",
      "duration": 29.833,
      "skills": [
        {
          "start": 9.625,
          "end": 11.375,
          "name": "Ease contact before wiping"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Picking up the cloth",
          "kind": "run"
        },
        {
          "at": 3.833,
          "header": "In progress",
          "text": "Lifting the cloth",
          "kind": "run"
        },
        {
          "at": 9.292,
          "header": "Tactile alert",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 11.375,
          "header": "Resuming",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 11.708,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 14.25,
          "header": "In progress",
          "text": "Wiping again",
          "kind": "run"
        },
        {
          "at": 18.542,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 21.25,
          "header": "In progress",
          "text": "Targeting the last strokes",
          "kind": "run"
        },
        {
          "at": 25.75,
          "header": "In progress",
          "text": "Exposing the plate",
          "kind": "run"
        },
        {
          "at": 28.75,
          "header": "Complete",
          "text": "Ink removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/plate-03.mp4",
        "poster": "media/real/insets/plate-03.jpg",
        "view": "External"
      },
      "views": {
        "front": {
          "src": "media/real/plate-03.mp4",
          "poster": "media/real/plate-03.jpg"
        },
        "left": {
          "src": "media/real/plate-03-left.mp4",
          "poster": "media/real/plate-03-left.jpg"
        },
        "right": {
          "src": "media/real/plate-03-right.mp4",
          "poster": "media/real/plate-03-right.jpg"
        }
      }
    },
    {
      "id": "plate-04",
      "title": "Ink remains after repeated passes",
      "robot": "RealMan",
      "category": "Plate wiping",
      "description": "The gripper backs off and tries another wiping pass.",
      "speed": 8,
      "recovery": {
        "id": "plate-04",
        "title": "Stop with the ink still visible",
        "issue": "A second tactile alert interrupts the approach.",
        "action": "The gripper backs off and tries another wiping pass.",
        "outcome": "The star remains visible. TouchICL releases the cloth and reports the incomplete task.",
        "trigger": 19.125,
        "type": "Tactile alert",
        "recoveryStart": 19.5,
        "recoveryEnd": 21.375
      },
      "src": "media/real/plate-04-wrist.mp4",
      "poster": "media/real/plate-04-wrist.jpg",
      "view": "Wrist",
      "outcome": "Failure",
      "duration": 42.292,
      "skills": [
        {
          "start": 10.125,
          "end": 11.792,
          "name": "Reduce pressure on the cloth"
        },
        {
          "start": 19.5,
          "end": 21.375,
          "name": "Back off before the next pass"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Picking up the cloth",
          "kind": "run"
        },
        {
          "at": 3.958,
          "header": "In progress",
          "text": "Lifting the cloth",
          "kind": "run"
        },
        {
          "at": 9.792,
          "header": "Tactile alert",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 11.792,
          "header": "Resuming",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 12.125,
          "header": "In progress",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 15.917,
          "header": "In progress",
          "text": "Ink still visible",
          "kind": "run"
        },
        {
          "at": 19.125,
          "header": "Tactile alert",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 21.375,
          "header": "Resuming",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 21.708,
          "header": "In progress",
          "text": "Wiping again",
          "kind": "run"
        },
        {
          "at": 28.125,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 31.083,
          "header": "In progress",
          "text": "Ink still visible",
          "kind": "run"
        },
        {
          "at": 33.75,
          "header": "In progress",
          "text": "Trying another fold",
          "kind": "run"
        },
        {
          "at": 35.708,
          "header": "In progress",
          "text": "Exposing the plate",
          "kind": "run"
        },
        {
          "at": 38.708,
          "header": "In progress",
          "text": "Ink still visible",
          "kind": "run"
        },
        {
          "at": 41.209,
          "header": "Stopped",
          "text": "Ink remains",
          "kind": "fail"
        }
      ],
      "inset": {
        "src": "media/real/insets/plate-04.mp4",
        "poster": "media/real/insets/plate-04.jpg",
        "view": "External"
      },
      "views": {
        "front": {
          "src": "media/real/plate-04.mp4",
          "poster": "media/real/plate-04.jpg"
        },
        "left": {
          "src": "media/real/plate-04-left.mp4",
          "poster": "media/real/plate-04-left.jpg"
        },
        "right": {
          "src": "media/real/plate-04-right.mp4",
          "poster": "media/real/plate-04-right.jpg"
        }
      }
    },
    {
      "id": "plate-05",
      "title": "Lifting the bunched cloth",
      "robot": "RealMan",
      "category": "Plate wiping",
      "description": "The gripper backs up slightly, lifts the cloth and carries it to the right.",
      "speed": 8,
      "recovery": {
        "id": "plate-05",
        "title": "Lift a bunched cloth",
        "issue": "The fabric bunches during a return stroke and a tactile alert stops the motion.",
        "action": "The gripper backs up slightly, lifts the cloth and carries it to the right.",
        "outcome": "The ink has disappeared from the upper left of the inner ring.",
        "trigger": 35.792,
        "type": "Tactile alert",
        "recoveryStart": 36.167,
        "recoveryEnd": 40.667
      },
      "src": "media/real/plate-05-wrist.mp4",
      "poster": "media/real/plate-05-wrist.jpg",
      "view": "Wrist",
      "outcome": "Success",
      "duration": 41.917,
      "skills": [
        {
          "start": 16.708,
          "end": 19.792,
          "name": "Change the wiping direction"
        },
        {
          "start": 36.167,
          "end": 40.667,
          "name": "Lift the bunched cloth"
        }
      ],
      "states": [
        {
          "at": 0,
          "header": "In progress",
          "text": "Picking up the cloth",
          "kind": "run"
        },
        {
          "at": 4.458,
          "header": "In progress",
          "text": "Lifting the cloth",
          "kind": "run"
        },
        {
          "at": 10.042,
          "header": "In progress",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 16.375,
          "header": "Grip opens",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 19.792,
          "header": "Resuming",
          "text": "Wiping the plate",
          "kind": "run"
        },
        {
          "at": 20.125,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 23.167,
          "header": "In progress",
          "text": "Wiping again",
          "kind": "run"
        },
        {
          "at": 27.708,
          "header": "In progress",
          "text": "Checking the mark",
          "kind": "run"
        },
        {
          "at": 31.25,
          "header": "In progress",
          "text": "Targeting a small spot",
          "kind": "run"
        },
        {
          "at": 35.792,
          "header": "Tactile alert",
          "text": "Easing pressure",
          "kind": "adjust"
        },
        {
          "at": 40.834,
          "header": "Complete",
          "text": "Ink removed",
          "kind": "ok"
        }
      ],
      "inset": {
        "src": "media/real/insets/plate-05.mp4",
        "poster": "media/real/insets/plate-05.jpg",
        "view": "External"
      },
      "views": {
        "front": {
          "src": "media/real/plate-05.mp4",
          "poster": "media/real/plate-05.jpg"
        },
        "left": {
          "src": "media/real/plate-05-left.mp4",
          "poster": "media/real/plate-05-left.jpg"
        },
        "right": {
          "src": "media/real/plate-05-right.mp4",
          "poster": "media/real/plate-05-right.jpg"
        }
      }
    },
    {
      "id": "cups-01",
      "robot": "Tianji",
      "category": "Cup stacking",
      "title": "Cup stacking · TouchICL",
      "description": "Each robot lifts the left cup over the middle one, then adds the last cup with its right gripper. Both stacks stay upright after release.",
      "src": "media/real/cups/touchicl-scene.mp4",
      "poster": "media/real/cups/touchicl-scene.jpg",
      "duration": 18.0,
      "view": "External",
      "executedSteps": 274,
      "outcome": "Success",
      "states": [
        {
          "at": 0.0,
          "header": "Step 0 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 0.5,
          "header": "Step 12 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 1.0,
          "header": "Step 24 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 1.5,
          "header": "Step 34 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 2.0,
          "header": "Step 42 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 2.5,
          "header": "Step 50 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 3.0,
          "header": "Step 57 / 274",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 3.5,
          "header": "Step 62 / 274",
          "text": "Close the left grip",
          "kind": "run"
        },
        {
          "at": 4.0,
          "header": "Step 68 / 274",
          "text": "Close the left grip",
          "kind": "run"
        },
        {
          "at": 4.5,
          "header": "Step 74 / 274",
          "text": "Try a deeper grip",
          "kind": "run"
        },
        {
          "at": 5.0,
          "header": "Step 83 / 274",
          "text": "Try a deeper grip",
          "kind": "run"
        },
        {
          "at": 5.5,
          "header": "Step 91 / 274",
          "text": "Try a deeper grip",
          "kind": "run"
        },
        {
          "at": 6.0,
          "header": "Step 98 / 274",
          "text": "Check contact",
          "kind": "run"
        },
        {
          "at": 6.5,
          "header": "Step 98 / 274",
          "text": "Test the grip",
          "kind": "adjust"
        },
        {
          "at": 7.0,
          "header": "Step 104 / 274",
          "text": "Lift the left cup",
          "kind": "run"
        },
        {
          "at": 7.5,
          "header": "Step 114 / 274",
          "text": "Lift the left cup",
          "kind": "run"
        },
        {
          "at": 8.0,
          "header": "Step 121 / 274",
          "text": "Align the rims",
          "kind": "run"
        },
        {
          "at": 8.5,
          "header": "Step 129 / 274",
          "text": "Align the rims",
          "kind": "run"
        },
        {
          "at": 9.0,
          "header": "Step 136 / 274",
          "text": "Align the rims",
          "kind": "run"
        },
        {
          "at": 9.5,
          "header": "Step 143 / 274",
          "text": "Release the cup",
          "kind": "run"
        },
        {
          "at": 10.0,
          "header": "Step 150 / 274",
          "text": "Two cups nested",
          "kind": "run"
        },
        {
          "at": 10.5,
          "header": "Step 158 / 274",
          "text": "Back off",
          "kind": "adjust"
        },
        {
          "at": 11.0,
          "header": "Step 159 / 274",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 11.5,
          "header": "Step 169 / 274",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 12.0,
          "header": "Step 183 / 274",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 12.5,
          "header": "Step 195 / 274",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 13.0,
          "header": "Step 204 / 274",
          "text": "Grip the last cup",
          "kind": "run"
        },
        {
          "at": 13.5,
          "header": "Step 211 / 274",
          "text": "Lift the last cup",
          "kind": "run"
        },
        {
          "at": 14.0,
          "header": "Step 219 / 274",
          "text": "Lift the last cup",
          "kind": "run"
        },
        {
          "at": 14.5,
          "header": "Step 231 / 274",
          "text": "Center the cup",
          "kind": "run"
        },
        {
          "at": 15.0,
          "header": "Step 241 / 274",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 15.5,
          "header": "Step 250 / 274",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 16.0,
          "header": "Step 258 / 274",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 16.5,
          "header": "Step 266 / 274",
          "text": "Open the grip",
          "kind": "run"
        },
        {
          "at": 17.0,
          "header": "Step 270 / 274",
          "text": "Check release",
          "kind": "adjust"
        },
        {
          "at": 17.5,
          "header": "Step 274 / 274",
          "text": "Three cups nested",
          "kind": "ok"
        }
      ],
      "observations": 36,
      "views": {
        "leftWrist": {
          "src": "media/real/cups/touchicl-leftWrist.mp4",
          "poster": "media/real/cups/touchicl-leftWrist.jpg"
        },
        "rightWrist": {
          "src": "media/real/cups/touchicl-rightWrist.mp4",
          "poster": "media/real/cups/touchicl-rightWrist.jpg"
        },
        "pads": {
          "src": "media/real/cups/touchicl-pads.mp4",
          "poster": "media/real/cups/touchicl-pads.jpg"
        }
      },
      "skills": [
        {
          "start": 6.5,
          "end": 7.0,
          "name": "Test the left grip"
        },
        {
          "start": 10.5,
          "end": 11.0,
          "name": "Ease the right arm back"
        },
        {
          "start": 17.0,
          "end": 17.5,
          "name": "Check the release"
        }
      ],
      "recovery": {
        "id": "cups-01",
        "title": "Test the grip before lifting",
        "type": "Contact change",
        "trigger": 6,
        "issue": "The controller cancels a planned lift when the left gripper senses a change in contact.",
        "recoveryStart": 6.5,
        "recoveryEnd": 7,
        "action": "TouchICL keeps the fingers closed and makes a short test lift. The cup rises with the gripper.",
        "outcome": "The left gripper nests the first two cups. The right gripper adds the third and releases it."
      }
    },
    {
      "id": "cups-base-01",
      "robot": "Tianji",
      "category": "Cup stacking",
      "title": "Cup stacking · TacTalent",
      "description": "Each robot lifts the left cup over the middle one, then adds the last cup with its right gripper. Both stacks stay upright after release.",
      "src": "media/real/cups/tactalent-scene.mp4",
      "poster": "media/real/cups/tactalent-scene.jpg",
      "duration": 23.0,
      "view": "External",
      "executedSteps": 443,
      "outcome": "Success",
      "states": [
        {
          "at": 0.0,
          "header": "Step 0 / 443",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 0.5,
          "header": "Step 10 / 443",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 1.0,
          "header": "Step 20 / 443",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 1.5,
          "header": "Step 30 / 443",
          "text": "Reach left",
          "kind": "run"
        },
        {
          "at": 2.0,
          "header": "Step 40 / 443",
          "text": "Grip the left cup",
          "kind": "run"
        },
        {
          "at": 2.5,
          "header": "Step 50 / 443",
          "text": "Lift the left cup",
          "kind": "run"
        },
        {
          "at": 3.0,
          "header": "Step 59 / 443",
          "text": "Lift the left cup",
          "kind": "run"
        },
        {
          "at": 3.5,
          "header": "Step 69 / 443",
          "text": "Lift the left cup",
          "kind": "run"
        },
        {
          "at": 4.0,
          "header": "Step 79 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 4.5,
          "header": "Step 88 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 5.0,
          "header": "Step 98 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 5.5,
          "header": "Step 108 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 6.0,
          "header": "Step 118 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 6.5,
          "header": "Step 128 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 7.0,
          "header": "Step 138 / 443",
          "text": "Release the cup",
          "kind": "run"
        },
        {
          "at": 7.5,
          "header": "Step 148 / 443",
          "text": "Two cups nested",
          "kind": "run"
        },
        {
          "at": 8.0,
          "header": "Step 158 / 443",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 8.5,
          "header": "Step 168 / 443",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 9.0,
          "header": "Step 178 / 443",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 9.5,
          "header": "Step 188 / 443",
          "text": "Reach right",
          "kind": "run"
        },
        {
          "at": 10.0,
          "header": "Step 198 / 443",
          "text": "Grip the last cup",
          "kind": "run"
        },
        {
          "at": 10.5,
          "header": "Step 208 / 443",
          "text": "Lift the last cup",
          "kind": "run"
        },
        {
          "at": 11.0,
          "header": "Step 218 / 443",
          "text": "Lift the last cup",
          "kind": "run"
        },
        {
          "at": 11.5,
          "header": "Step 228 / 443",
          "text": "Lift the last cup",
          "kind": "run"
        },
        {
          "at": 12.0,
          "header": "Step 238 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 12.5,
          "header": "Step 245 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 13.0,
          "header": "Step 255 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 13.5,
          "header": "Step 265 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 14.0,
          "header": "Step 275 / 443",
          "text": "Move to center",
          "kind": "run"
        },
        {
          "at": 14.5,
          "header": "Step 285 / 443",
          "text": "Raise the cup",
          "kind": "run"
        },
        {
          "at": 15.0,
          "header": "Step 295 / 443",
          "text": "Center the cup",
          "kind": "run"
        },
        {
          "at": 15.5,
          "header": "Step 305 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 16.0,
          "header": "Step 315 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 16.5,
          "header": "Step 325 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 17.0,
          "header": "Step 335 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 17.5,
          "header": "Step 345 / 443",
          "text": "Lower the cup",
          "kind": "run"
        },
        {
          "at": 18.0,
          "header": "Step 355 / 443",
          "text": "Open the grip",
          "kind": "run"
        },
        {
          "at": 18.5,
          "header": "Step 365 / 443",
          "text": "Move clear",
          "kind": "run"
        },
        {
          "at": 19.0,
          "header": "Step 375 / 443",
          "text": "Move clear",
          "kind": "run"
        },
        {
          "at": 19.5,
          "header": "Step 385 / 443",
          "text": "Move clear",
          "kind": "run"
        },
        {
          "at": 20.0,
          "header": "Step 395 / 443",
          "text": "Move clear",
          "kind": "run"
        },
        {
          "at": 20.5,
          "header": "Step 403 / 443",
          "text": "Three cups nested",
          "kind": "ok"
        },
        {
          "at": 21.0,
          "header": "Step 413 / 443",
          "text": "Three cups nested",
          "kind": "ok"
        },
        {
          "at": 21.5,
          "header": "Step 423 / 443",
          "text": "Three cups nested",
          "kind": "ok"
        },
        {
          "at": 22.0,
          "header": "Step 433 / 443",
          "text": "Three cups nested",
          "kind": "ok"
        },
        {
          "at": 22.5,
          "header": "Step 443 / 443",
          "text": "Three cups nested",
          "kind": "ok"
        }
      ],
      "observations": 46,
      "views": {
        "leftWrist": {
          "src": "media/real/cups/tactalent-leftWrist.mp4",
          "poster": "media/real/cups/tactalent-leftWrist.jpg"
        },
        "rightWrist": {
          "src": "media/real/cups/tactalent-rightWrist.mp4",
          "poster": "media/real/cups/tactalent-rightWrist.jpg"
        },
        "pads": {
          "src": "media/real/cups/tactalent-pads.mp4",
          "poster": "media/real/cups/tactalent-pads.jpg"
        }
      }
    }
  ],
  "sim": [
    {
      "id": "gear-pair",
      "title": "Assemble and turn gears",
      "benchmark": "OpenViTac",
      "src": "media/sim/gear-pair.mp4",
      "poster": "media/sim/gear-pair.jpg",
      "duration": 8.9,
      "category": "Rotation",
      "description": "Fit the red gear onto its post and turn it to drive the cyan gear."
    },
    {
      "id": "usb-insertion",
      "title": "Insert a USB plug",
      "benchmark": "OpenViTac",
      "src": "media/sim/usb-insertion.mp4",
      "poster": "media/sim/usb-insertion.jpg",
      "duration": 8.4,
      "category": "Insertion",
      "description": "Move the plug between fixtures and seat it in the red socket.",
      "views": {
        "touch": {
          "src": "media/sim/usb-insertion-touch.mp4"
        }
      },
      "recovery": {
        "id": "usb-insertion",
        "title": "Keep the plug in hand",
        "issue": "The plug is still leaving the blue fixture.",
        "action": "The gripper pauses and lifts another 3 mm without opening.",
        "outcome": "The plug moves across to the red socket.",
        "trigger": 2.5,
        "recoveryStart": 2.8,
        "recoveryEnd": 3.1,
        "seed": 10003,
        "type": "Contact change"
      }
    },
    {
      "id": "hdmi-insertion",
      "title": "Insert an HDMI plug",
      "benchmark": "UniVTAC",
      "src": "media/sim/hdmi-insertion.mp4",
      "poster": "media/sim/hdmi-insertion.jpg",
      "duration": 8.9,
      "category": "Insertion",
      "description": "Guide the connector into a narrow port while keeping the plug straight.",
      "views": {
        "touch": {
          "src": "media/sim/hdmi-insertion-touch.mp4"
        }
      },
      "recovery": {
        "id": "hdmi-insertion",
        "title": "Check the HDMI fit",
        "issue": "The plug meets resistance at the port.",
        "action": "The gripper keeps its alignment and tests a 0.6 mm downward motion.",
        "outcome": "The connector seats in the port.",
        "trigger": 3.313,
        "recoveryStart": 3.574,
        "recoveryEnd": 4.272,
        "seed": 1000000,
        "type": "Contact change"
      }
    },
    {
      "id": "tube-insertion",
      "title": "Insert a test tube",
      "benchmark": "UniVTAC",
      "src": "media/sim/tube-insertion.mp4",
      "poster": "media/sim/tube-insertion.jpg",
      "duration": 8.33,
      "category": "Insertion",
      "description": "Guide a 20 mm tube into a 20.5 mm opening on a sloped surface."
    },
    {
      "id": "bottle-shelf",
      "title": "Place a bottle on a shelf",
      "benchmark": "UniVTAC",
      "src": "media/sim/bottle-shelf.mp4",
      "poster": "media/sim/bottle-shelf.jpg",
      "duration": 9.27,
      "category": "Placement",
      "description": "Guide an upright bottle into the shelf cavity."
    },
    {
      "id": "key-removal",
      "title": "Remove a key",
      "benchmark": "UniVTAC",
      "src": "media/sim/key-removal.mp4",
      "poster": "media/sim/key-removal.jpg",
      "duration": 8.9,
      "category": "Rotation",
      "description": "Turn the key in the lock and withdraw it without losing the grip.",
      "views": {
        "touch": {
          "src": "media/sim/key-removal-touch.mp4"
        }
      },
      "recovery": {
        "id": "key-removal",
        "title": "Ease a binding key",
        "issue": "The key twists against the lock.",
        "action": "The gripper turns back slightly while keeping the key seated.",
        "outcome": "The key comes straight out.",
        "trigger": 5.932,
        "recoveryStart": 6.198,
        "recoveryEnd": 6.995,
        "seed": 1000001,
        "type": "Contact change"
      }
    },
    {
      "id": "usb-retry",
      "title": "Retry a USB insertion",
      "benchmark": "OpenViTac",
      "src": "media/sim/usb-retry.mp4",
      "poster": "media/sim/usb-retry.jpg",
      "duration": 8.9,
      "category": "Insertion",
      "description": "Back the plug off the rim, shift the tip and try the opening again.",
      "views": {
        "touch": {
          "src": "media/sim/usb-retry-touch.mp4"
        }
      },
      "recovery": {
        "id": "usb-retry",
        "title": "Back off the rim",
        "issue": "The plug meets the rim of the red socket.",
        "action": "The gripper backs off 4.2 mm, shifts the tip and tries again.",
        "outcome": "The plug slides into the socket.",
        "trigger": 4.026,
        "recoveryStart": 4.25,
        "recoveryEnd": 7.307,
        "seed": 10002,
        "type": "Contact change"
      }
    },
    {
      "id": "golf-regrasp",
      "title": "Lift a golf ball",
      "benchmark": "TacMind",
      "src": "media/sim/golf-regrasp.mp4",
      "poster": "media/sim/golf-regrasp.jpg",
      "duration": 5.0,
      "category": "Grasping",
      "description": "TouchICL checks the load on its fingertips before lifting the golf ball from the rail.",
      "views": {
        "touch": {
          "src": "media/sim/golf-regrasp-touch.mp4"
        }
      },
      "seed": 10001,
      "task": "recog10",
      "outcome": "Success"
    },
    {
      "id": "moving-key",
      "title": "Meet a moving lock",
      "benchmark": "TacMind",
      "src": "media/sim/moving-key.mp4",
      "poster": "media/sim/moving-key.jpg",
      "duration": 8.55,
      "category": "Moving targets",
      "description": "Carry a key from the table and guide it into a lock on a conveyor.",
      "views": {
        "touch": {
          "src": "media/sim/moving-key-touch.mp4"
        }
      },
      "seed": 10007,
      "task": "dynamic5",
      "outcome": "Success",
      "recovery": {
        "id": "moving-key",
        "title": "Realign the key",
        "seed": 10007,
        "type": "Tactile alert",
        "issue": "TouchICL cancels 14 pending actions.",
        "action": "The robot corrects the alignment while the lock moves.",
        "outcome": "The key enters the moving lock.",
        "trigger": 5.6,
        "recoveryStart": 6.0,
        "recoveryEnd": 7.1
      }
    },
    {
      "id": "gear-seat",
      "title": "Seat a gear on a post",
      "benchmark": "TacMind",
      "src": "media/sim/gear-seat.mp4",
      "poster": "media/sim/gear-seat.jpg",
      "duration": 6.65,
      "category": "Insertion",
      "description": "Pick up the gear and fit its bore over a post on the white base.",
      "views": {
        "touch": {
          "src": "media/sim/gear-seat-touch.mp4"
        }
      },
      "seed": 10014,
      "task": "precision3",
      "outcome": "Success",
      "recovery": {
        "id": "gear-seat",
        "title": "Keep the gear engaged",
        "seed": 10014,
        "type": "Tactile alert",
        "issue": "TouchICL cancels 9 pending actions.",
        "action": "The robot adjusts the gear without pulling it clear of the post.",
        "outcome": "The gear seats on the fixture.",
        "trigger": 5.3,
        "recoveryStart": 5.65,
        "recoveryEnd": 6.0
      }
    },
    {
      "id": "fragile-chip",
      "title": "Transfer a fragile chip",
      "benchmark": "OpenViTac",
      "src": "media/sim/fragile-chip.mp4",
      "poster": "media/sim/fragile-chip.jpg",
      "duration": 8.9,
      "category": "Grasping",
      "description": "Carry a single potato chip across the table into a small tray."
    },
    {
      "id": "empty-can",
      "title": "Find the empty can",
      "benchmark": "OpenViTac",
      "src": "media/sim/empty-can.mp4",
      "poster": "media/sim/empty-can.jpg",
      "duration": 8.9,
      "category": "Sorting",
      "description": "Select the empty drink can and transfer it into the basket."
    },
    {
      "id": "hexagonal-prism",
      "title": "Fit a hexagonal prism",
      "benchmark": "OpenViTac",
      "src": "media/sim/hexagonal-prism.mp4",
      "poster": "media/sim/hexagonal-prism.jpg",
      "duration": 8.4,
      "category": "Insertion",
      "description": "Match the red prism to the six-sided opening in the sorting box."
    },
    {
      "id": "drawer",
      "title": "Open a drawer",
      "benchmark": "OpenViTac",
      "src": "media/sim/drawer.mp4",
      "poster": "media/sim/drawer.jpg",
      "duration": 6.0,
      "category": "Grasping",
      "description": "Catch the handle and pull the upper drawer open."
    },
    {
      "id": "half-cylinder",
      "title": "Fit a half cylinder",
      "benchmark": "OpenViTac",
      "src": "media/sim/half-cylinder.mp4",
      "poster": "media/sim/half-cylinder.jpg",
      "duration": 6.9,
      "category": "Insertion",
      "description": "Turn the blue block to match the curved opening in the box."
    },
    {
      "id": "cube-sort",
      "title": "Match a cube to its slot",
      "benchmark": "OpenViTac",
      "src": "media/sim/cube-sort.mp4",
      "poster": "media/sim/cube-sort.jpg",
      "duration": 6.1,
      "category": "Insertion",
      "description": "Find the square opening among three different shapes."
    },
    {
      "id": "roughness-regrasp",
      "title": "Find the rough block",
      "benchmark": "OpenViTac",
      "src": "media/sim/roughness-regrasp.mp4",
      "poster": "media/sim/roughness-regrasp.jpg",
      "duration": 5.4,
      "category": "Sorting",
      "description": "Choose the rougher of two dark blocks and move it to the yellow plate."
    },
    {
      "id": "hardness-sort",
      "title": "Sort by hardness",
      "benchmark": "OpenViTac",
      "src": "media/sim/hardness-sort.mp4",
      "poster": "media/sim/hardness-sort.jpg",
      "duration": 3.6,
      "category": "Sorting",
      "description": "Probe the red block and move the softer material to the blue plate."
    },
    {
      "id": "weight-sort",
      "title": "Sort by weight",
      "benchmark": "OpenViTac",
      "src": "media/sim/weight-sort.mp4",
      "poster": "media/sim/weight-sort.jpg",
      "duration": 6.4,
      "category": "Sorting",
      "description": "Lift the block to judge its weight and move the heavy block to yellow."
    },
    {
      "id": "texture-sort",
      "title": "Sort by surface texture",
      "benchmark": "OpenViTac",
      "src": "media/sim/texture-sort.mp4",
      "poster": "media/sim/texture-sort.jpg",
      "duration": 4.0,
      "category": "Sorting",
      "description": "Place a smooth block on the blue plate after checking its surface."
    },
    {
      "id": "can-lift",
      "title": "Raise a horizontal can",
      "benchmark": "UniVTAC",
      "src": "media/sim/can-lift.mp4",
      "poster": "media/sim/can-lift.jpg",
      "duration": 8.9,
      "category": "Grasping",
      "description": "Lift the can from its side and bring it upright.",
      "views": {
        "touch": {
          "src": "media/sim/can-lift-touch.mp4"
        }
      },
      "recovery": {
        "id": "can-lift",
        "title": "Steady a tilted can",
        "issue": "The can begins to tilt as it leaves the table.",
        "action": "The gripper tests a short, controlled lift.",
        "outcome": "The can comes upright.",
        "trigger": 2.392,
        "recoveryStart": 2.648,
        "recoveryEnd": 3.075,
        "seed": 1000000,
        "type": "Contact change"
      }
    },
    {
      "id": "wall-bottle",
      "title": "Lift a bottle by a wall",
      "benchmark": "UniVTAC",
      "src": "media/sim/wall-bottle.mp4",
      "poster": "media/sim/wall-bottle.jpg",
      "duration": 8.9,
      "category": "Grasping",
      "description": "Raise the bottle from the table while keeping its base close to the wall."
    },
    {
      "id": "inclined-hole",
      "title": "Find the hole angle",
      "benchmark": "UniVTAC",
      "src": "media/sim/inclined-hole.mp4",
      "poster": "media/sim/inclined-hole.jpg",
      "duration": 7.7,
      "category": "Insertion",
      "description": "Tip the tube to follow the hidden angle of the opening."
    },
    {
      "id": "cylinder-sort",
      "title": "Sort a cylinder",
      "benchmark": "UniVTAC",
      "src": "media/sim/cylinder-sort.mp4",
      "poster": "media/sim/cylinder-sort.jpg",
      "duration": 3.57,
      "category": "Sorting",
      "description": "Use the surface texture of a cylinder to select its destination."
    },
    {
      "id": "three-pin",
      "title": "Seat a power plug",
      "benchmark": "TacMind",
      "src": "media/sim/three-pin.mp4",
      "poster": "media/sim/three-pin.jpg",
      "duration": 5.0,
      "category": "Insertion",
      "description": "Guide three pins into a socket and check the seated plug.",
      "seed": 10004,
      "task": "precision4",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/three-pin-touch.mp4"
        }
      },
      "recovery": {
        "id": "three-pin",
        "title": "Keep the plug engaged",
        "seed": 10004,
        "type": "Tactile alert",
        "issue": "TouchICL cancels 11 pending actions.",
        "action": "The robot adjusts the plug while keeping it in contact with the socket.",
        "outcome": "The three pins enter the socket.",
        "trigger": 1.912,
        "recoveryStart": 2.574,
        "recoveryEnd": 3.088
      }
    },
    {
      "id": "moving-gear",
      "title": "Intercept a gear mount",
      "benchmark": "TacMind",
      "src": "media/sim/moving-gear.mp4",
      "poster": "media/sim/moving-gear.jpg",
      "duration": 16.85,
      "category": "Moving targets",
      "description": "Line up a gear with its post as the base travels past the arm.",
      "seed": 10014,
      "task": "dynamic9",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-gear-touch.mp4"
        }
      },
      "recovery": {
        "id": "moving-gear",
        "title": "Follow the moving mount",
        "seed": 10014,
        "type": "Tactile alert",
        "issue": "TouchICL cancels 11 pending actions.",
        "action": "The robot keeps the gear in contact as the mount moves.",
        "outcome": "The gear seats on the moving post.",
        "trigger": 12.65,
        "recoveryStart": 15.8,
        "recoveryEnd": 16.0
      }
    },
    {
      "id": "moving-tube",
      "title": "Track a moving socket",
      "benchmark": "TacMind",
      "src": "media/sim/moving-tube.mp4",
      "poster": "media/sim/moving-tube.jpg",
      "duration": 7.45,
      "category": "Moving targets",
      "description": "Transfer a test tube into an angled opening on the moving platform.",
      "seed": 10001,
      "task": "dynamic3",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-tube-touch.mp4"
        }
      }
    },
    {
      "id": "moving-hdmi",
      "title": "Catch a moving HDMI port",
      "benchmark": "TacMind",
      "src": "media/sim/moving-hdmi.mp4",
      "poster": "media/sim/moving-hdmi.jpg",
      "duration": 6.25,
      "category": "Moving targets",
      "description": "Pick up the connector and follow the port as it travels along the belt.",
      "seed": 10017,
      "task": "dynamic7",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-hdmi-touch.mp4"
        }
      }
    },
    {
      "id": "moving-usb",
      "title": "Plug into a moving socket",
      "benchmark": "TacMind",
      "src": "media/sim/moving-usb.mp4",
      "poster": "media/sim/moving-usb.jpg",
      "duration": 10.3,
      "category": "Moving targets",
      "description": "Bring a held USB plug into line with a traveling socket.",
      "seed": 10004,
      "task": "dynamic2",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-usb-touch.mp4"
        }
      }
    },
    {
      "id": "moving-source",
      "title": "Pick from a conveyor",
      "benchmark": "TacMind",
      "src": "media/sim/moving-source.mp4",
      "poster": "media/sim/moving-source.jpg",
      "duration": 11.95,
      "category": "Moving targets",
      "description": "Lift a tube from the belt and transfer it to a stationary angled opening.",
      "seed": 10001,
      "task": "dynamic4",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-source-touch.mp4"
        }
      }
    },
    {
      "id": "moving-gear-pick",
      "title": "Transfer a moving gear",
      "benchmark": "TacMind",
      "src": "media/sim/moving-gear-pick.mp4",
      "poster": "media/sim/moving-gear-pick.jpg",
      "duration": 9.2,
      "category": "Moving targets",
      "description": "Lift a gear from the moving platform and press it onto the table fixture.",
      "seed": 10003,
      "task": "dynamic10",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-gear-pick-touch.mp4"
        }
      },
      "recovery": {
        "id": "moving-gear-pick",
        "title": "Transfer the gear",
        "seed": 10003,
        "type": "Tactile alert",
        "issue": "TouchICL cancels 11 pending actions.",
        "action": "The robot adjusts the gear while maintaining contact.",
        "outcome": "The gear moves from the conveyor to the stationary fixture.",
        "trigger": 8.0,
        "recoveryStart": 8.35,
        "recoveryEnd": 8.7
      }
    },
    {
      "id": "moving-key-pick",
      "title": "Transfer a key",
      "benchmark": "TacMind",
      "src": "media/sim/moving-key-pick.mp4",
      "poster": "media/sim/moving-key-pick.jpg",
      "duration": 8.15,
      "category": "Moving targets",
      "description": "Withdraw a key from a moving lock and fit it into a fixed one.",
      "seed": 10007,
      "task": "dynamic6",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/moving-key-pick-touch.mp4"
        }
      }
    },
    {
      "id": "thread-count",
      "title": "Feel the threads",
      "benchmark": "TacMind",
      "src": "media/sim/thread-count.mp4",
      "poster": "media/sim/thread-count.jpg",
      "duration": 6.1,
      "category": "Sorting",
      "description": "Use touch to identify the part with the most threads.",
      "views": {
        "touch": {
          "src": "media/sim/thread-count-touch.mp4"
        }
      },
      "seed": 10004,
      "task": "recog5",
      "outcome": "Success",
      "recovery": {
        "id": "thread-count",
        "title": "Check the load",
        "seed": 10004,
        "type": "Tactile alert",
        "issue": "TouchICL cancels 6 pending actions.",
        "action": "TouchICL checks how the load shifts across the fingertips.",
        "outcome": "The robot selects the threaded part.",
        "trigger": 2.4,
        "recoveryStart": 2.8,
        "recoveryEnd": 3.4
      }
    },
    {
      "id": "golf-selection",
      "title": "Sort two white balls",
      "benchmark": "TacMind",
      "src": "media/sim/golf-selection.mp4",
      "poster": "media/sim/golf-selection.jpg",
      "duration": 5.5,
      "category": "Sorting",
      "description": "Identify the dimpled golf ball and place it in the cup on the left.",
      "seed": 10000,
      "task": "recog4",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/golf-selection-touch.mp4"
        }
      }
    },
    {
      "id": "box-peg",
      "title": "Orient a rectangular peg",
      "benchmark": "TacMind",
      "src": "media/sim/box-peg.mp4",
      "poster": "media/sim/box-peg.jpg",
      "duration": 12.2,
      "category": "Insertion",
      "description": "Lift a horizontal peg from the box and turn it upright for insertion.",
      "seed": 10006,
      "task": "recog8",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/box-peg-touch.mp4"
        }
      }
    },
    {
      "id": "ridged-cap",
      "title": "Find a ribbed cap",
      "benchmark": "TacMind",
      "src": "media/sim/ridged-cap.mp4",
      "poster": "media/sim/ridged-cap.jpg",
      "duration": 5.0,
      "category": "Sorting",
      "description": "Place the cap with horizontal ribs in the bowl.",
      "seed": 10000,
      "task": "recog7",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/ridged-cap-touch.mp4"
        }
      }
    },
    {
      "id": "nut-selection",
      "title": "Retrieve the larger nut",
      "benchmark": "TacMind",
      "src": "media/sim/nut-selection.mp4",
      "poster": "media/sim/nut-selection.jpg",
      "duration": 7.0,
      "category": "Sorting",
      "description": "Select the larger of two nuts from a compartment tray.",
      "seed": 10014,
      "task": "recog0",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/nut-selection-touch.mp4"
        }
      }
    },
    {
      "id": "token-selection",
      "title": "Identify a sawtooth edge",
      "benchmark": "TacMind",
      "src": "media/sim/token-selection.mp4",
      "poster": "media/sim/token-selection.jpg",
      "duration": 5.0,
      "category": "Sorting",
      "description": "Lift the token with a sawtooth edge and place it on the round mat.",
      "seed": 10013,
      "task": "recog2",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/token-selection-touch.mp4"
        }
      }
    },
    {
      "id": "hidden-object",
      "title": "Retrieve a hidden part",
      "benchmark": "TacMind",
      "src": "media/sim/hidden-object.mp4",
      "poster": "media/sim/hidden-object.jpg",
      "duration": 5.0,
      "category": "Grasping",
      "description": "Reach into the box and lift the selected object from the bottom.",
      "seed": 10004,
      "task": "recog9",
      "outcome": "Success",
      "views": {
        "touch": {
          "src": "media/sim/hidden-object-touch.mp4"
        }
      }
    }
  ],
  "compare": [
    {
      "id": "real-gear-08",
      "title": "Recentering the grip",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/gear-08.mp4",
        "poster": "media/real/gear-08.jpg",
        "duration": 32.042,
        "outcome": "Success",
        "skills": [
          {
            "start": 7.042,
            "end": 7.833,
            "name": "Unload blocked contact"
          },
          {
            "start": 17.708,
            "end": 19.75,
            "name": "Align bore with peg"
          },
          {
            "start": 23.875,
            "end": 25.0,
            "name": "Verify gear seating"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 6.875,
            "header": "Force limit",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 8.375,
            "header": "Resuming",
            "text": "Gear pickup",
            "kind": "run"
          },
          {
            "at": 17.542,
            "header": "Force limit",
            "text": "Realigning the gear",
            "kind": "adjust"
          },
          {
            "at": 20.0,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 23.708,
            "header": "Force limit",
            "text": "Checking the fit",
            "kind": "adjust"
          },
          {
            "at": 25.25,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 31.292,
            "header": "Complete",
            "text": "Gear seated",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/gear-08.mp4",
          "poster": "media/real/insets/gear-08.jpg"
        }
      },
      "theirs": {
        "src": "media/real/r2-tactalent-gear-01.mp4",
        "poster": "media/real/r2-tactalent-gear-01.jpg",
        "duration": 4.917,
        "outcome": "Failure",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 4.167,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/r2-tactalent-gear-01.mp4",
          "poster": "media/real/insets/r2-tactalent-gear-01.jpg"
        }
      },
      "description": "TouchICL reopens the fingers, centers the grip and lifts the gear. TacTalent stops before lifting it.",
      "task": "gear",
      "try": 1,
      "pairing": "independent",
      "recoveryClip": "gear-08"
    },
    {
      "id": "real-gear-06",
      "title": "Meshing gear teeth",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/gear-06.mp4",
        "poster": "media/real/gear-06.jpg",
        "duration": 27.375,
        "outcome": "Success",
        "skills": [
          {
            "start": 11.75,
            "end": 12.875,
            "name": "Unload blocked contact"
          },
          {
            "start": 13.917,
            "end": 15.125,
            "name": "Align bore with peg"
          },
          {
            "start": 17.25,
            "end": 18.375,
            "name": "Align gear teeth"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 11.625,
            "header": "Force limit",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 13.125,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 13.75,
            "header": "Force limit",
            "text": "Realigning the gear",
            "kind": "adjust"
          },
          {
            "at": 15.375,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 17.125,
            "header": "Force limit",
            "text": "Adjusting tooth angle",
            "kind": "adjust"
          },
          {
            "at": 18.625,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 26.625,
            "header": "Complete",
            "text": "Gear seated",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/gear-06.mp4",
          "poster": "media/real/insets/gear-06.jpg"
        }
      },
      "theirs": {
        "src": "media/real/tactalent-gear-02.mp4",
        "poster": "media/real/tactalent-gear-02.jpg",
        "duration": 18.667,
        "outcome": "Failure",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 17.917,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/tactalent-gear-02.mp4",
          "poster": "media/real/insets/tactalent-gear-02.jpg"
        }
      },
      "description": "The gears mesh after several adjustments in the TouchICL trial. TacTalent stops before release.",
      "task": "gear",
      "try": 2,
      "pairing": "independent",
      "recoveryClip": "gear-06"
    },
    {
      "id": "real-gear-03",
      "title": "Gear alignment",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/gear-03.mp4",
        "poster": "media/real/gear-03.jpg",
        "duration": 21.292,
        "outcome": "Success",
        "skills": [
          {
            "start": 12.875,
            "end": 14.625,
            "name": "Align bore with peg"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 12.792,
            "header": "Force limit",
            "text": "Realigning the gear",
            "kind": "adjust"
          },
          {
            "at": 14.875,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 20.542,
            "header": "Complete",
            "text": "Gear seated",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/gear-03.mp4",
          "poster": "media/real/insets/gear-03.jpg"
        }
      },
      "theirs": {
        "src": "media/real/tactalent-gear-03.mp4",
        "poster": "media/real/tactalent-gear-03.jpg",
        "duration": 18.125,
        "outcome": "Failure",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 17.375,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/tactalent-gear-03.mp4",
          "poster": "media/real/insets/tactalent-gear-03.jpg"
        }
      },
      "description": "TouchICL lowers the gear onto the peg and releases it. TacTalent stops during a second descent.",
      "task": "gear",
      "try": 3,
      "pairing": "independent",
      "recoveryClip": "gear-03"
    },
    {
      "id": "real-gear-02",
      "title": "Retrying the pickup",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/tr-gear-02.mp4",
        "poster": "media/real/tr-gear-02.jpg",
        "duration": 28.333,
        "outcome": "Success",
        "skills": [
          {
            "start": 2.9,
            "end": 4.9,
            "name": "Unload blocked contact",
            "approximate": true
          },
          {
            "start": 6.0,
            "end": 7.4,
            "name": "Unload blocked contact",
            "approximate": true
          },
          {
            "start": 20.9,
            "end": 22.4,
            "name": "Align gear teeth",
            "approximate": true
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 2.9,
            "header": "Adjustment",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 5.15,
            "header": "Resuming",
            "text": "Gear pickup",
            "kind": "run"
          },
          {
            "at": 6.0,
            "header": "Adjustment",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 7.65,
            "header": "Resuming",
            "text": "Gear pickup",
            "kind": "run"
          },
          {
            "at": 20.9,
            "header": "Adjustment",
            "text": "Adjusting tooth angle",
            "kind": "adjust"
          },
          {
            "at": 22.65,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 27.583,
            "header": "Complete",
            "text": "Gear seated",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/tr-gear-02.mp4",
          "poster": "media/real/insets/tr-gear-02.jpg",
          "stills": true
        }
      },
      "theirs": {
        "src": "media/real/tr-tactalent-gear-04.mp4",
        "poster": "media/real/tr-tactalent-gear-04.jpg",
        "duration": 4.417,
        "outcome": "Failure",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 3.667,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/tr-tactalent-gear-04.mp4",
          "poster": "media/real/insets/tr-tactalent-gear-04.jpg"
        }
      },
      "description": "TouchICL retries the grasp and seats the gear. TacTalent stops before lifting it.",
      "task": "gear",
      "try": 4,
      "pairing": "independent",
      "approximate": true
    },
    {
      "id": "real-gear-05",
      "title": "Gear assembly",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/gear-05.mp4",
        "poster": "media/real/gear-05.jpg",
        "duration": 19.959,
        "outcome": "Success",
        "skills": [
          {
            "start": 12.125,
            "end": 13.708,
            "name": "Align bore with peg"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 11.958,
            "header": "Tactile alert",
            "text": "Realigning the gear",
            "kind": "adjust"
          },
          {
            "at": 13.958,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 19.209,
            "header": "Complete",
            "text": "Gear seated",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/gear-05.mp4",
          "poster": "media/real/insets/gear-05.jpg"
        }
      },
      "theirs": {
        "src": "media/real/tactalent-gear-05.mp4",
        "poster": "media/real/tactalent-gear-05.jpg",
        "duration": 14.834,
        "outcome": "Failure",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 14.084,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/tactalent-gear-05.mp4",
          "poster": "media/real/insets/tactalent-gear-05.jpg"
        }
      },
      "description": "TouchICL realigns and seats the gear. The TacTalent run stops during adjustment.",
      "task": "gear",
      "try": 5,
      "pairing": "independent",
      "recoveryClip": "gear-05"
    },
    {
      "id": "real-gear-07",
      "title": "Turning the gear into place",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/gear-07.mp4",
        "poster": "media/real/gear-07.jpg",
        "duration": 23.334,
        "outcome": "Success",
        "skills": [
          {
            "start": 14.75,
            "end": 16.792,
            "name": "Align bore with peg"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 14.583,
            "header": "Force limit",
            "text": "Realigning the gear",
            "kind": "adjust"
          },
          {
            "at": 17.042,
            "header": "Resuming",
            "text": "Gear alignment",
            "kind": "run"
          },
          {
            "at": 22.584,
            "header": "Complete",
            "text": "Gear seated",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/gear-07.mp4",
          "poster": "media/real/insets/gear-07.jpg"
        }
      },
      "theirs": {
        "src": "media/real/r2-tactalent-gear-07.mp4",
        "poster": "media/real/r2-tactalent-gear-07.jpg",
        "duration": 18.667,
        "outcome": "Failure",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Gear assembly",
            "kind": "run"
          },
          {
            "at": 17.917,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/r2-tactalent-gear-07.mp4",
          "poster": "media/real/insets/r2-tactalent-gear-07.jpg"
        }
      },
      "description": "TouchICL changes the angle and releases the seated gear. TacTalent stops partway down the peg.",
      "task": "gear",
      "try": 6,
      "pairing": "independent",
      "recoveryClip": "gear-07"
    },
    {
      "id": "real-unlock-04",
      "title": "Turning against resistance",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/unlock-04.mp4",
        "poster": "media/real/unlock-04.jpg",
        "duration": 34.5,
        "outcome": "Success",
        "skills": [
          {
            "start": 7.208,
            "end": 7.5,
            "name": "Preserve engagement"
          },
          {
            "start": 7.875,
            "end": 9.625,
            "name": "Unload rotation"
          },
          {
            "start": 13.417,
            "end": 13.667,
            "name": "Unload rotation"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 7.042,
            "header": "Force limit",
            "text": "Keeping the key seated",
            "kind": "adjust"
          },
          {
            "at": 7.708,
            "header": "Force limit",
            "text": "Easing the twist",
            "kind": "adjust"
          },
          {
            "at": 9.875,
            "header": "Resuming",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 13.25,
            "header": "Force limit",
            "text": "Easing the twist",
            "kind": "adjust"
          },
          {
            "at": 14.75,
            "header": "Resuming",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 33.75,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/unlock-04.mp4",
          "poster": "media/real/insets/unlock-04.jpg"
        }
      },
      "theirs": {
        "src": "media/real/r2-tactalent-unlock-01.mp4",
        "poster": "media/real/r2-tactalent-unlock-01.jpg",
        "duration": 38.833,
        "outcome": "Success",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 38.083,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/r2-tactalent-unlock-01.mp4",
          "poster": "media/real/insets/r2-tactalent-unlock-01.jpg"
        }
      },
      "description": "TouchICL eases back and resumes the turn. Both arms extract the key. An operator ends the TacTalent trial.",
      "task": "unlock",
      "try": 1,
      "pairing": "independent",
      "recoveryClip": "unlock-04"
    },
    {
      "id": "real-unlock-01",
      "title": "Turning the key",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/unlock-01.mp4",
        "poster": "media/real/unlock-01.jpg",
        "duration": 19.584,
        "outcome": "Success",
        "skills": [],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 18.834,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/unlock-01.mp4",
          "poster": "media/real/insets/unlock-01.jpg"
        }
      },
      "theirs": {
        "src": "media/real/tr-tactalent-unlock-02.mp4",
        "poster": "media/real/tr-tactalent-unlock-02.jpg",
        "duration": 39.875,
        "outcome": "Success",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 39.125,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/tr-tactalent-unlock-02.mp4",
          "poster": "media/real/insets/tr-tactalent-unlock-02.jpg"
        }
      },
      "description": "Both arms turn and remove the key. TouchICL ends the run after extraction. An operator ends the TacTalent trial.",
      "task": "unlock",
      "try": 2,
      "pairing": "independent"
    },
    {
      "id": "real-unlock-02",
      "title": "Key extraction",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/unlock-02.mp4",
        "poster": "media/real/unlock-02.jpg",
        "duration": 16.834,
        "outcome": "Success",
        "skills": [],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 16.084,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/unlock-02.mp4",
          "poster": "media/real/insets/unlock-02.jpg"
        }
      },
      "theirs": {
        "src": "media/real/tactalent-unlock-03.mp4",
        "poster": "media/real/tactalent-unlock-03.jpg",
        "duration": 35.5,
        "outcome": "Success",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 34.75,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/tactalent-unlock-03.mp4",
          "poster": "media/real/insets/tactalent-unlock-03.jpg"
        }
      },
      "description": "Both trials succeed. TouchICL ends the run after extraction. An operator ends the TacTalent trial.",
      "task": "unlock",
      "try": 3,
      "pairing": "independent"
    },
    {
      "id": "real-unlock-03",
      "title": "A key left in the lock",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/tr-unlock-03.mp4",
        "poster": "media/real/tr-unlock-03.jpg",
        "duration": 15.917,
        "outcome": "Failure",
        "skills": [
          {
            "start": 6.208,
            "end": 10.458,
            "name": "Unload rotation"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 6.125,
            "header": "Force limit",
            "text": "Easing the twist",
            "kind": "adjust"
          },
          {
            "at": 10.708,
            "header": "Resuming",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 15.167,
            "header": "Stopped",
            "text": "Key still engaged",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/tr-unlock-03.mp4",
          "poster": "media/real/insets/tr-unlock-03.jpg"
        }
      },
      "theirs": {
        "src": "media/real/tr-tactalent-unlock-04.mp4",
        "poster": "media/real/tr-tactalent-unlock-04.jpg",
        "duration": 49.667,
        "outcome": "Success",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 48.917,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/tr-tactalent-unlock-04.mp4",
          "poster": "media/real/insets/tr-tactalent-unlock-04.jpg"
        }
      },
      "description": "TouchICL stops with the key still in the lock. TacTalent extracts the key, and an operator ends the run.",
      "task": "unlock",
      "try": 4,
      "pairing": "independent"
    },
    {
      "id": "real-unlock-05",
      "title": "Withdrawing the key",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/unlock-05.mp4",
        "poster": "media/real/unlock-05.jpg",
        "duration": 37.125,
        "outcome": "Success",
        "skills": [
          {
            "start": 7.833,
            "end": 9.667,
            "name": "Unload rotation"
          },
          {
            "start": 14.333,
            "end": 14.542,
            "name": "Preserve engagement"
          },
          {
            "start": 15.542,
            "end": 17.417,
            "name": "Unload rotation"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 7.708,
            "header": "Force limit",
            "text": "Easing the twist",
            "kind": "adjust"
          },
          {
            "at": 9.917,
            "header": "Resuming",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 14.125,
            "header": "Force limit",
            "text": "Keeping the key seated",
            "kind": "adjust"
          },
          {
            "at": 15.417,
            "header": "Force limit",
            "text": "Easing the twist",
            "kind": "adjust"
          },
          {
            "at": 17.667,
            "header": "Resuming",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 36.375,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/unlock-05.mp4",
          "poster": "media/real/insets/unlock-05.jpg"
        }
      },
      "theirs": {
        "src": "media/real/r2-tactalent-unlock-05.mp4",
        "poster": "media/real/r2-tactalent-unlock-05.jpg",
        "duration": 51.583,
        "outcome": "Success",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Key extraction",
            "kind": "run"
          },
          {
            "at": 50.833,
            "header": "Complete",
            "text": "Key removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/r2-tactalent-unlock-05.mp4",
          "poster": "media/real/insets/r2-tactalent-unlock-05.jpg"
        }
      },
      "description": "Both arms free the key. TouchICL stops after extraction. TacTalent holds the key until an operator ends the run.",
      "task": "unlock",
      "try": 5,
      "pairing": "independent",
      "recoveryClip": "unlock-05"
    },
    {
      "id": "real-board-01",
      "task": "board",
      "title": "Easing the wiping stroke",
      "description": "TouchICL briefly reverses its stroke to reduce the load. Both runs clear the writing. An operator ends the TacTalent run.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/board-01.mp4",
        "poster": "media/real/board-01.jpg",
        "duration": 34.959,
        "skills": [
          {
            "start": 7.083,
            "end": 7.792,
            "name": "Verify load transfer"
          },
          {
            "start": 16.583,
            "end": 17.042,
            "name": "Unload blocked contact"
          }
        ],
        "outcome": "Success",
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 6.917,
            "header": "Tactile alert",
            "text": "Testing the lift",
            "kind": "adjust"
          },
          {
            "at": 8.417,
            "header": "Resuming",
            "text": "Eraser pickup",
            "kind": "run"
          },
          {
            "at": 12,
            "header": "In progress",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 16.417,
            "header": "Force limit",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 17.917,
            "header": "Resuming",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 34.209,
            "header": "Complete",
            "text": "Writing cleared",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-01.mp4",
          "poster": "media/real/insets/board-01.jpg"
        }
      },
      "theirs": {
        "src": "media/real/board-base-01.mp4",
        "poster": "media/real/board-base-01.jpg",
        "outcome": "Success",
        "duration": 89.875,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 12,
            "header": "In progress",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 41,
            "header": "In progress",
            "text": "Holding position",
            "kind": "run"
          },
          {
            "at": 89.125,
            "header": "Complete",
            "text": "Writing cleared",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-base-01.mp4",
          "poster": "media/real/insets/board-base-01.jpg"
        }
      },
      "pairing": "independent",
      "recoveryClip": "board-01",
      "try": 1
    },
    {
      "id": "real-board-02",
      "task": "board",
      "title": "Testing the grip",
      "description": "TouchICL checks whether the eraser lifts with the gripper. TacTalent stops when the gripper opening exceeds its limit.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/board-ours-02.mp4",
        "poster": "media/real/board-ours-02.jpg",
        "outcome": "Success",
        "duration": 55.833,
        "skills": [
          {
            "start": 5.667,
            "end": 6.0,
            "name": "Verify load transfer"
          },
          {
            "start": 6.417,
            "end": 6.833,
            "name": "Verify load transfer"
          },
          {
            "start": 10.875,
            "end": 11.292,
            "name": "Unload blocked contact"
          },
          {
            "start": 11.625,
            "end": 12.0,
            "name": "Check eraser contact"
          },
          {
            "start": 29.792,
            "end": 30.292,
            "name": "Test return stroke"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 5.5,
            "header": "Force limit",
            "text": "Testing the lift",
            "kind": "adjust"
          },
          {
            "at": 6.25,
            "header": "Force limit",
            "text": "Testing the lift",
            "kind": "adjust"
          },
          {
            "at": 7.75,
            "header": "Resuming",
            "text": "Eraser pickup",
            "kind": "run"
          },
          {
            "at": 10.708,
            "header": "Force limit",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 11.5,
            "header": "Force limit",
            "text": "Checking contact",
            "kind": "adjust"
          },
          {
            "at": 13.0,
            "header": "Resuming",
            "text": "Eraser pickup",
            "kind": "run"
          },
          {
            "at": 22,
            "header": "In progress",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 29.625,
            "header": "Tactile alert",
            "text": "Reversing the stroke",
            "kind": "adjust"
          },
          {
            "at": 31.125,
            "header": "Resuming",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 55.083,
            "header": "Complete",
            "text": "Writing cleared",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-ours-02.mp4",
          "poster": "media/real/insets/board-ours-02.jpg"
        }
      },
      "theirs": {
        "src": "media/real/board-base-02.mp4",
        "poster": "media/real/board-base-02.jpg",
        "outcome": "Failure",
        "duration": 5.167,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 4.417,
            "header": "Stopped",
            "text": "Gripper opening limit",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-base-02.mp4",
          "poster": "media/real/insets/board-base-02.jpg"
        }
      },
      "pairing": "independent",
      "recoveryClip": "board-02",
      "try": 2
    },
    {
      "id": "real-board-03",
      "task": "board",
      "title": "Keeping the eraser flat",
      "description": "TouchICL tests a short sideways stroke. TacTalent tips the eraser onto its edge before a collision stop.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/board-ours-03.mp4",
        "poster": "media/real/board-ours-03.jpg",
        "outcome": "Success",
        "duration": 35.667,
        "skills": [
          {
            "start": 14.542,
            "end": 15.25,
            "name": "Check eraser contact"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 13,
            "header": "In progress",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 14.458,
            "header": "Tactile alert",
            "text": "Checking contact",
            "kind": "adjust"
          },
          {
            "at": 15.958,
            "header": "Resuming",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 34.917,
            "header": "Complete",
            "text": "Writing cleared",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-ours-03.mp4",
          "poster": "media/real/insets/board-ours-03.jpg"
        }
      },
      "theirs": {
        "src": "media/real/board-base-03.mp4",
        "poster": "media/real/board-base-03.jpg",
        "outcome": "Failure",
        "duration": 24.75,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 4,
            "header": "In progress",
            "text": "Eraser on edge",
            "kind": "run"
          },
          {
            "at": 24.0,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-base-03.mp4",
          "poster": "media/real/insets/board-base-03.jpg"
        }
      },
      "pairing": "independent",
      "recoveryClip": "board-03",
      "try": 3
    },
    {
      "id": "real-board-04",
      "task": "board",
      "title": "Lifting to relieve pressure",
      "description": "When the fingers spread under load, TouchICL lifts slightly and resumes wiping. TacTalent stops with the eraser on edge.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/board-ours-04.mp4",
        "poster": "media/real/board-ours-04.jpg",
        "outcome": "Success",
        "duration": 30.0,
        "skills": [
          {
            "start": 14.333,
            "end": 14.583,
            "name": "Check eraser contact"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 12,
            "header": "In progress",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 14.167,
            "header": "Grip opens",
            "text": "Checking contact",
            "kind": "adjust"
          },
          {
            "at": 15.667,
            "header": "Resuming",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 29.25,
            "header": "Complete",
            "text": "Writing cleared",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-ours-04.mp4",
          "poster": "media/real/insets/board-ours-04.jpg"
        }
      },
      "theirs": {
        "src": "media/real/board-base-04.mp4",
        "poster": "media/real/board-base-04.jpg",
        "outcome": "Failure",
        "duration": 14.167,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 7.4,
            "header": "In progress",
            "text": "Eraser on edge",
            "kind": "run"
          },
          {
            "at": 13.417,
            "header": "Stopped",
            "text": "Collision protection",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-base-04.mp4",
          "poster": "media/real/insets/board-base-04.jpg"
        }
      },
      "pairing": "independent",
      "recoveryClip": "board-04",
      "try": 4
    },
    {
      "id": "real-board-05",
      "task": "board",
      "title": "Lifting the eraser to reduce pressure",
      "description": "TouchICL eases pressure and continues wiping. The TacTalent gripper opens beyond its limit. The operator reported a scratch on the board.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/board-ours-05.mp4",
        "poster": "media/real/board-ours-05.jpg",
        "outcome": "Success",
        "duration": 36.75,
        "skills": [
          {
            "start": 9.458,
            "end": 10.375,
            "name": "Unload blocked contact"
          },
          {
            "start": 16.625,
            "end": 16.875,
            "name": "Relieve pressure"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 9.292,
            "header": "Force limit",
            "text": "Backing off",
            "kind": "adjust"
          },
          {
            "at": 10.792,
            "header": "Resuming",
            "text": "Eraser pickup",
            "kind": "run"
          },
          {
            "at": 14,
            "header": "In progress",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 16.458,
            "header": "Grip opens",
            "text": "Lifting slightly",
            "kind": "adjust"
          },
          {
            "at": 17.958,
            "header": "Resuming",
            "text": "Wiping the board",
            "kind": "run"
          },
          {
            "at": 36.0,
            "header": "Complete",
            "text": "Writing cleared",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-ours-05.mp4",
          "poster": "media/real/insets/board-ours-05.jpg"
        }
      },
      "theirs": {
        "src": "media/real/board-base-05.mp4",
        "poster": "media/real/board-base-05.jpg",
        "outcome": "Failure",
        "duration": 15.0,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Board wiping",
            "kind": "run"
          },
          {
            "at": 8.6,
            "header": "In progress",
            "text": "Eraser tilts",
            "kind": "run"
          },
          {
            "at": 12.042,
            "header": "In progress",
            "text": "Wrist close-up",
            "kind": "run"
          },
          {
            "at": 12.96,
            "header": "Wrist close-up",
            "text": "Line beside finger",
            "kind": "run"
          },
          {
            "at": 14.25,
            "header": "Stopped",
            "text": "Gripper opening limit",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/board-base-05.mp4",
          "poster": "media/real/insets/board-base-05.jpg"
        }
      },
      "pairing": "independent",
      "recoveryClip": "board-05",
      "try": 5,
      "detail": {
        "src": "media/real/board-detail.mp4",
        "poster": "media/real/board-detail.jpg",
        "duration": 16.6,
        "title": "Board contact under magnification"
      }
    },
    {
      "id": "real-plate-01",
      "task": "plate",
      "title": "Lifting the cloth after a force stop",
      "description": "Both robots reach the force limit during a wipe. TouchICL reverses a short distance and lifts the cloth. Both robots move the cloth aside to reveal a clean plate.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/plate-01-wrist.mp4",
        "poster": "media/real/plate-01-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 33.875,
        "executedSteps": 88,
        "skills": [
          {
            "start": 22.958,
            "end": 26.583,
            "name": "Relieve pressure and lift"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 4.875,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 10.75,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 15.625,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 17.5,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 22.583,
            "header": "Force limit",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 26.583,
            "header": "Resuming",
            "text": "Moving the cloth aside",
            "kind": "run"
          },
          {
            "at": 26.917,
            "header": "In progress",
            "text": "Returning the cloth",
            "kind": "run"
          },
          {
            "at": 32.792,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-01.mp4",
          "poster": "media/real/insets/plate-01.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-01-before.jpg",
            "x": 40,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-01-after.jpg",
            "x": 40,
            "y": 39
          }
        }
      },
      "theirs": {
        "src": "media/real/plate-base-01-wrist.mp4",
        "poster": "media/real/plate-base-01-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 41.417,
        "executedSteps": 172,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 6.0,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 11.708,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 24.042,
            "header": "Force limit",
            "text": "Lifting the cloth",
            "kind": "adjust"
          },
          {
            "at": 26.958,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 29.625,
            "header": "In progress",
            "text": "Returning the cloth",
            "kind": "run"
          },
          {
            "at": 40.334,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-base-01.mp4",
          "poster": "media/real/insets/plate-base-01.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-base-01-before.jpg",
            "x": 40,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-base-01-after.jpg",
            "x": 39,
            "y": 39
          }
        }
      },
      "pairing": "independent",
      "recoveryClip": "plate-01",
      "try": 1
    },
    {
      "id": "real-plate-02",
      "task": "plate",
      "title": "Testing a new fold",
      "description": "TouchICL lifts a thicker fold in small steps to check its grip before wiping again. TacTalent clears the mark with overlapping strokes.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/plate-02-wrist.mp4",
        "poster": "media/real/plate-02-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 55.125,
        "executedSteps": 147,
        "skills": [
          {
            "start": 18.125,
            "end": 19.875,
            "name": "Back away from the rim"
          },
          {
            "start": 34.042,
            "end": 36.583,
            "name": "Test the grip on the fold"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 4.208,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 11.375,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 17.792,
            "header": "Tactile alert",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 19.875,
            "header": "Resuming",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 20.208,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 26.625,
            "header": "In progress",
            "text": "Grasping a new fold",
            "kind": "run"
          },
          {
            "at": 33.667,
            "header": "Tactile alert",
            "text": "Checking the grip",
            "kind": "adjust"
          },
          {
            "at": 36.583,
            "header": "Resuming",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 36.917,
            "header": "In progress",
            "text": "Positioning the fold",
            "kind": "run"
          },
          {
            "at": 38.583,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 40.5,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 43.5,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 51.208,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 54.042,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-02.mp4",
          "poster": "media/real/insets/plate-02.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-02-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-02-after.jpg",
            "x": 38,
            "y": 33
          }
        }
      },
      "theirs": {
        "src": "media/real/plate-base-02-wrist.mp4",
        "poster": "media/real/plate-base-02-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 40.292,
        "executedSteps": 177,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 8.25,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 14.0,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 22.083,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 27.75,
            "header": "In progress",
            "text": "Returning the cloth",
            "kind": "run"
          },
          {
            "at": 39.209,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-base-02.mp4",
          "poster": "media/real/insets/plate-base-02.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-base-02-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-base-02-after.jpg",
            "x": 50,
            "y": 39
          }
        }
      },
      "pairing": "independent",
      "recoveryClip": "plate-02",
      "try": 2
    },
    {
      "id": "real-plate-03",
      "task": "plate",
      "title": "Wiping across the remaining strokes",
      "description": "TouchICL uncovers a few black strokes and wipes across them. TacTalent uses a diagonal return pass. Both clear the mark.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/plate-03-wrist.mp4",
        "poster": "media/real/plate-03-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 29.833,
        "executedSteps": 65,
        "skills": [
          {
            "start": 9.625,
            "end": 11.375,
            "name": "Ease contact before wiping"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 3.833,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 9.292,
            "header": "Tactile alert",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 11.375,
            "header": "Resuming",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 11.708,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 14.25,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 18.542,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 21.25,
            "header": "In progress",
            "text": "Targeting the last strokes",
            "kind": "run"
          },
          {
            "at": 25.75,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 28.75,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-03.mp4",
          "poster": "media/real/insets/plate-03.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-03-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-03-after.jpg",
            "x": 37,
            "y": 36
          }
        }
      },
      "theirs": {
        "src": "media/real/plate-base-03-wrist.mp4",
        "poster": "media/real/plate-base-03-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 40.417,
        "executedSteps": 175,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 5.792,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 14.417,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 17.292,
            "header": "In progress",
            "text": "Diagonal return pass",
            "kind": "run"
          },
          {
            "at": 20.333,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 26.208,
            "header": "In progress",
            "text": "Returning the cloth",
            "kind": "run"
          },
          {
            "at": 39.334,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-base-03.mp4",
          "poster": "media/real/insets/plate-base-03.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-base-03-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-base-03-after.jpg",
            "x": 51,
            "y": 39
          }
        }
      },
      "pairing": "independent",
      "recoveryClip": "plate-03",
      "try": 3
    },
    {
      "id": "real-plate-04",
      "task": "plate",
      "title": "Ink remains after repeated passes",
      "description": "The black star is still visible when TouchICL lifts the cloth after two tactile alerts. TouchICL stops and reports the remaining ink. The operator stops TacTalent with part of the mark still visible.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/plate-04-wrist.mp4",
        "poster": "media/real/plate-04-wrist.jpg",
        "view": "Wrist",
        "outcome": "Failure",
        "duration": 42.292,
        "executedSteps": 115,
        "skills": [
          {
            "start": 10.125,
            "end": 11.792,
            "name": "Reduce pressure on the cloth"
          },
          {
            "start": 19.5,
            "end": 21.375,
            "name": "Back off before the next pass"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 3.958,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 9.792,
            "header": "Tactile alert",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 11.792,
            "header": "Resuming",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 12.125,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 15.917,
            "header": "In progress",
            "text": "Ink still visible",
            "kind": "run"
          },
          {
            "at": 19.125,
            "header": "Tactile alert",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 21.375,
            "header": "Resuming",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 21.708,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 28.125,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 31.083,
            "header": "In progress",
            "text": "Ink still visible",
            "kind": "run"
          },
          {
            "at": 33.75,
            "header": "In progress",
            "text": "Trying another fold",
            "kind": "run"
          },
          {
            "at": 35.708,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 38.708,
            "header": "In progress",
            "text": "Ink still visible",
            "kind": "run"
          },
          {
            "at": 41.209,
            "header": "Stopped",
            "text": "Ink remains",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-04.mp4",
          "poster": "media/real/insets/plate-04.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-04-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-04-after.jpg",
            "x": 29,
            "y": 39
          }
        }
      },
      "theirs": {
        "src": "media/real/plate-base-04-wrist.mp4",
        "poster": "media/real/plate-base-04-wrist.jpg",
        "view": "Wrist",
        "outcome": "Failure",
        "duration": 50.292,
        "executedSteps": 186,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 5.5,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 14.0,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 22.167,
            "header": "In progress",
            "text": "Targeting a small spot",
            "kind": "run"
          },
          {
            "at": 27.625,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 39.25,
            "header": "In progress",
            "text": "Exposing the plate",
            "kind": "run"
          },
          {
            "at": 42.125,
            "header": "In progress",
            "text": "Returning the cloth",
            "kind": "run"
          },
          {
            "at": 46.917,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 49.209,
            "header": "Operator stop",
            "text": "Ink remains",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-base-04.mp4",
          "poster": "media/real/insets/plate-base-04.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-base-04-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-base-04-after.jpg",
            "x": 50,
            "y": 38
          }
        }
      },
      "pairing": "independent",
      "recoveryClip": "plate-04",
      "try": 4
    },
    {
      "id": "real-plate-05",
      "task": "plate",
      "title": "Lifting the bunched cloth",
      "description": "TouchICL lifts the bunched cloth to reveal a clear surface. TacTalent still reports a spot at step 437. The operator stops the run at step 456.",
      "benchmark": "RealMan",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/real/plate-05-wrist.mp4",
        "poster": "media/real/plate-05-wrist.jpg",
        "view": "Wrist",
        "outcome": "Success",
        "duration": 41.917,
        "executedSteps": 92,
        "skills": [
          {
            "start": 16.708,
            "end": 19.792,
            "name": "Change the wiping direction"
          },
          {
            "start": 36.167,
            "end": 40.667,
            "name": "Lift the bunched cloth"
          }
        ],
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 4.458,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 10.042,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 16.375,
            "header": "Grip opens",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 19.792,
            "header": "Resuming",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 20.125,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 23.167,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 27.708,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 31.25,
            "header": "In progress",
            "text": "Targeting a small spot",
            "kind": "run"
          },
          {
            "at": 35.792,
            "header": "Tactile alert",
            "text": "Easing pressure",
            "kind": "adjust"
          },
          {
            "at": 40.834,
            "header": "Complete",
            "text": "Ink removed",
            "kind": "ok"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-05.mp4",
          "poster": "media/real/insets/plate-05.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-05-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-05-after.jpg",
            "x": 29,
            "y": 32
          }
        }
      },
      "theirs": {
        "src": "media/real/plate-base-05-wrist.mp4",
        "poster": "media/real/plate-base-05-wrist.jpg",
        "view": "Wrist",
        "outcome": "Failure",
        "duration": 127.042,
        "executedSteps": 456,
        "states": [
          {
            "at": 0,
            "header": "In progress",
            "text": "Picking up the cloth",
            "kind": "run"
          },
          {
            "at": 8.708,
            "header": "In progress",
            "text": "Lifting the cloth",
            "kind": "run"
          },
          {
            "at": 11.667,
            "header": "In progress",
            "text": "Wiping the plate",
            "kind": "run"
          },
          {
            "at": 22.875,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 28.708,
            "header": "In progress",
            "text": "Ink still visible",
            "kind": "run"
          },
          {
            "at": 31.958,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 69.042,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 77.292,
            "header": "In progress",
            "text": "Wiping again",
            "kind": "run"
          },
          {
            "at": 105.208,
            "header": "In progress",
            "text": "Targeting a small spot",
            "kind": "run"
          },
          {
            "at": 113.708,
            "header": "In progress",
            "text": "Checking the mark",
            "kind": "run"
          },
          {
            "at": 121.458,
            "header": "In progress",
            "text": "Trying a wider grip",
            "kind": "run"
          },
          {
            "at": 125.959,
            "header": "Operator stop",
            "text": "Ink remains",
            "kind": "fail"
          }
        ],
        "inset": {
          "src": "media/real/insets/plate-base-05.mp4",
          "poster": "media/real/insets/plate-base-05.jpg",
          "view": "External"
        },
        "inspection": {
          "before": {
            "src": "media/real/inspection/plate-base-05-before.jpg",
            "x": 36,
            "y": 40
          },
          "after": {
            "src": "media/real/inspection/plate-base-05-after.jpg",
            "x": 40,
            "y": 44
          }
        }
      },
      "pairing": "independent",
      "recoveryClip": "plate-05",
      "try": 5
    },
    {
      "id": "real-cups-01",
      "task": "cups",
      "try": 1,
      "title": "Stacking three cups with two arms",
      "description": "Each robot lifts the left cup over the middle one, then adds the last cup with its right gripper. Both stacks stay upright after release.",
      "benchmark": "Tianji",
      "baseline": "TacTalent",
      "pairing": "independent",
      "keyframes": true,
      "recoveryClip": "cups-01",
      "ours": {
        "src": "media/real/cups/touchicl-scene.mp4",
        "poster": "media/real/cups/touchicl-scene.jpg",
        "duration": 18.0,
        "view": "External",
        "executedSteps": 274,
        "outcome": "Success",
        "states": [
          {
            "at": 0.0,
            "header": "Step 0 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 0.5,
            "header": "Step 12 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 1.0,
            "header": "Step 24 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 1.5,
            "header": "Step 34 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 2.0,
            "header": "Step 42 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 2.5,
            "header": "Step 50 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 3.0,
            "header": "Step 57 / 274",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 3.5,
            "header": "Step 62 / 274",
            "text": "Close the left grip",
            "kind": "run"
          },
          {
            "at": 4.0,
            "header": "Step 68 / 274",
            "text": "Close the left grip",
            "kind": "run"
          },
          {
            "at": 4.5,
            "header": "Step 74 / 274",
            "text": "Try a deeper grip",
            "kind": "run"
          },
          {
            "at": 5.0,
            "header": "Step 83 / 274",
            "text": "Try a deeper grip",
            "kind": "run"
          },
          {
            "at": 5.5,
            "header": "Step 91 / 274",
            "text": "Try a deeper grip",
            "kind": "run"
          },
          {
            "at": 6.0,
            "header": "Step 98 / 274",
            "text": "Check contact",
            "kind": "run"
          },
          {
            "at": 6.5,
            "header": "Step 98 / 274",
            "text": "Test the grip",
            "kind": "adjust"
          },
          {
            "at": 7.0,
            "header": "Step 104 / 274",
            "text": "Lift the left cup",
            "kind": "run"
          },
          {
            "at": 7.5,
            "header": "Step 114 / 274",
            "text": "Lift the left cup",
            "kind": "run"
          },
          {
            "at": 8.0,
            "header": "Step 121 / 274",
            "text": "Align the rims",
            "kind": "run"
          },
          {
            "at": 8.5,
            "header": "Step 129 / 274",
            "text": "Align the rims",
            "kind": "run"
          },
          {
            "at": 9.0,
            "header": "Step 136 / 274",
            "text": "Align the rims",
            "kind": "run"
          },
          {
            "at": 9.5,
            "header": "Step 143 / 274",
            "text": "Release the cup",
            "kind": "run"
          },
          {
            "at": 10.0,
            "header": "Step 150 / 274",
            "text": "Two cups nested",
            "kind": "run"
          },
          {
            "at": 10.5,
            "header": "Step 158 / 274",
            "text": "Back off",
            "kind": "adjust"
          },
          {
            "at": 11.0,
            "header": "Step 159 / 274",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 11.5,
            "header": "Step 169 / 274",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 12.0,
            "header": "Step 183 / 274",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 12.5,
            "header": "Step 195 / 274",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 13.0,
            "header": "Step 204 / 274",
            "text": "Grip the last cup",
            "kind": "run"
          },
          {
            "at": 13.5,
            "header": "Step 211 / 274",
            "text": "Lift the last cup",
            "kind": "run"
          },
          {
            "at": 14.0,
            "header": "Step 219 / 274",
            "text": "Lift the last cup",
            "kind": "run"
          },
          {
            "at": 14.5,
            "header": "Step 231 / 274",
            "text": "Center the cup",
            "kind": "run"
          },
          {
            "at": 15.0,
            "header": "Step 241 / 274",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 15.5,
            "header": "Step 250 / 274",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 16.0,
            "header": "Step 258 / 274",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 16.5,
            "header": "Step 266 / 274",
            "text": "Open the grip",
            "kind": "run"
          },
          {
            "at": 17.0,
            "header": "Step 270 / 274",
            "text": "Check release",
            "kind": "adjust"
          },
          {
            "at": 17.5,
            "header": "Step 274 / 274",
            "text": "Three cups nested",
            "kind": "ok"
          }
        ],
        "observations": 36,
        "views": {
          "leftWrist": {
            "src": "media/real/cups/touchicl-leftWrist.mp4",
            "poster": "media/real/cups/touchicl-leftWrist.jpg"
          },
          "rightWrist": {
            "src": "media/real/cups/touchicl-rightWrist.mp4",
            "poster": "media/real/cups/touchicl-rightWrist.jpg"
          },
          "pads": {
            "src": "media/real/cups/touchicl-pads.mp4",
            "poster": "media/real/cups/touchicl-pads.jpg"
          }
        },
        "skills": [
          {
            "start": 6.5,
            "end": 7.0,
            "name": "Test the left grip"
          },
          {
            "start": 10.5,
            "end": 11.0,
            "name": "Ease the right arm back"
          },
          {
            "start": 17.0,
            "end": 17.5,
            "name": "Check the release"
          }
        ]
      },
      "theirs": {
        "src": "media/real/cups/tactalent-scene.mp4",
        "poster": "media/real/cups/tactalent-scene.jpg",
        "duration": 23.0,
        "view": "External",
        "executedSteps": 443,
        "outcome": "Success",
        "states": [
          {
            "at": 0.0,
            "header": "Step 0 / 443",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 0.5,
            "header": "Step 10 / 443",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 1.0,
            "header": "Step 20 / 443",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 1.5,
            "header": "Step 30 / 443",
            "text": "Reach left",
            "kind": "run"
          },
          {
            "at": 2.0,
            "header": "Step 40 / 443",
            "text": "Grip the left cup",
            "kind": "run"
          },
          {
            "at": 2.5,
            "header": "Step 50 / 443",
            "text": "Lift the left cup",
            "kind": "run"
          },
          {
            "at": 3.0,
            "header": "Step 59 / 443",
            "text": "Lift the left cup",
            "kind": "run"
          },
          {
            "at": 3.5,
            "header": "Step 69 / 443",
            "text": "Lift the left cup",
            "kind": "run"
          },
          {
            "at": 4.0,
            "header": "Step 79 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 4.5,
            "header": "Step 88 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 5.0,
            "header": "Step 98 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 5.5,
            "header": "Step 108 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 6.0,
            "header": "Step 118 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 6.5,
            "header": "Step 128 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 7.0,
            "header": "Step 138 / 443",
            "text": "Release the cup",
            "kind": "run"
          },
          {
            "at": 7.5,
            "header": "Step 148 / 443",
            "text": "Two cups nested",
            "kind": "run"
          },
          {
            "at": 8.0,
            "header": "Step 158 / 443",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 8.5,
            "header": "Step 168 / 443",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 9.0,
            "header": "Step 178 / 443",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 9.5,
            "header": "Step 188 / 443",
            "text": "Reach right",
            "kind": "run"
          },
          {
            "at": 10.0,
            "header": "Step 198 / 443",
            "text": "Grip the last cup",
            "kind": "run"
          },
          {
            "at": 10.5,
            "header": "Step 208 / 443",
            "text": "Lift the last cup",
            "kind": "run"
          },
          {
            "at": 11.0,
            "header": "Step 218 / 443",
            "text": "Lift the last cup",
            "kind": "run"
          },
          {
            "at": 11.5,
            "header": "Step 228 / 443",
            "text": "Lift the last cup",
            "kind": "run"
          },
          {
            "at": 12.0,
            "header": "Step 238 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 12.5,
            "header": "Step 245 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 13.0,
            "header": "Step 255 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 13.5,
            "header": "Step 265 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 14.0,
            "header": "Step 275 / 443",
            "text": "Move to center",
            "kind": "run"
          },
          {
            "at": 14.5,
            "header": "Step 285 / 443",
            "text": "Raise the cup",
            "kind": "run"
          },
          {
            "at": 15.0,
            "header": "Step 295 / 443",
            "text": "Center the cup",
            "kind": "run"
          },
          {
            "at": 15.5,
            "header": "Step 305 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 16.0,
            "header": "Step 315 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 16.5,
            "header": "Step 325 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 17.0,
            "header": "Step 335 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 17.5,
            "header": "Step 345 / 443",
            "text": "Lower the cup",
            "kind": "run"
          },
          {
            "at": 18.0,
            "header": "Step 355 / 443",
            "text": "Open the grip",
            "kind": "run"
          },
          {
            "at": 18.5,
            "header": "Step 365 / 443",
            "text": "Move clear",
            "kind": "run"
          },
          {
            "at": 19.0,
            "header": "Step 375 / 443",
            "text": "Move clear",
            "kind": "run"
          },
          {
            "at": 19.5,
            "header": "Step 385 / 443",
            "text": "Move clear",
            "kind": "run"
          },
          {
            "at": 20.0,
            "header": "Step 395 / 443",
            "text": "Move clear",
            "kind": "run"
          },
          {
            "at": 20.5,
            "header": "Step 403 / 443",
            "text": "Three cups nested",
            "kind": "ok"
          },
          {
            "at": 21.0,
            "header": "Step 413 / 443",
            "text": "Three cups nested",
            "kind": "ok"
          },
          {
            "at": 21.5,
            "header": "Step 423 / 443",
            "text": "Three cups nested",
            "kind": "ok"
          },
          {
            "at": 22.0,
            "header": "Step 433 / 443",
            "text": "Three cups nested",
            "kind": "ok"
          },
          {
            "at": 22.5,
            "header": "Step 443 / 443",
            "text": "Three cups nested",
            "kind": "ok"
          }
        ],
        "observations": 46,
        "views": {
          "leftWrist": {
            "src": "media/real/cups/tactalent-leftWrist.mp4",
            "poster": "media/real/cups/tactalent-leftWrist.jpg"
          },
          "rightWrist": {
            "src": "media/real/cups/tactalent-rightWrist.mp4",
            "poster": "media/real/cups/tactalent-rightWrist.jpg"
          },
          "pads": {
            "src": "media/real/cups/tactalent-pads.mp4",
            "poster": "media/real/cups/tactalent-pads.jpg"
          }
        }
      }
    },
    {
      "id": "gears",
      "title": "Gear assembly",
      "benchmark": "OpenViTac",
      "seed": 10070,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/gears-ours.mp4?v=d8d91af1de",
        "poster": "media/compare/gears-ours.jpg?v=76f26af242",
        "duration": 6.577,
        "outcome": "Success",
        "seed": 10070,
        "steps": 171,
        "decisions": 26
      },
      "theirs": {
        "src": "media/compare/gears-theirs.mp4?v=3ea774cf00",
        "poster": "media/compare/gears-theirs.jpg?v=72d4cdf16c",
        "duration": 3.692,
        "outcome": "Success",
        "seed": 10070,
        "steps": 96,
        "decisions": 11
      },
      "description": "Both methods seat the red gear and turn the pair. TouchICL takes 171 control steps and TacTalent takes 96.",
      "pairing": "same"
    },
    {
      "id": "t2-mount",
      "title": "Gear placement on a conveyor",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-mount-ours.mp4",
        "poster": "media/compare/t2-mount-ours.jpg",
        "duration": 9.3333,
        "seed": 10012,
        "steps": 224,
        "decisions": 20,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-mount-theirs.mp4",
        "poster": "media/compare/t2-mount-theirs.jpg",
        "duration": 15.8333,
        "seed": 10012,
        "steps": 380,
        "decisions": 87,
        "outcome": "Failure"
      },
      "description": "Line up a gear with its post as the base travels past the arm.",
      "pairing": "same",
      "task": "dynamic9",
      "seed": 10012
    },
    {
      "id": "u2-hdmi-2",
      "title": "HDMI insertion",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-hdmi-2-ours.mp4",
        "poster": "media/compare/u2-hdmi-2-ours.jpg",
        "duration": 12.781,
        "outcome": "Success",
        "seed": 1000002,
        "steps": 205
      },
      "theirs": {
        "src": "media/compare/u2-hdmi-2-theirs.mp4",
        "poster": "media/compare/u2-hdmi-2-theirs.jpg",
        "duration": 16.75,
        "outcome": "Failure",
        "seed": 1000002,
        "steps": 267
      },
      "description": "The gripper lifts and rotates the plug during the GPT-GEAR attempt. TouchICL seats the connector.",
      "seed": 1000002,
      "pairing": "same"
    },
    {
      "id": "o2-usb",
      "title": "USB insertion",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "TouchICL seats the plug. In the other layout, the metal tip remains above the red socket.",
      "ours": {
        "src": "media/compare/o2-usb-ours.mp4?v=fc3d54a55b",
        "poster": "media/compare/o2-usb-ours.jpg?v=dc53cfc2aa",
        "duration": 6.273,
        "outcome": "Success",
        "seed": 10001,
        "steps": 138,
        "decisions": 17
      },
      "theirs": {
        "src": "media/compare/o2-usb-theirs.mp4",
        "poster": "media/compare/o2-usb-theirs.jpg",
        "duration": 13.636,
        "outcome": "Failure",
        "seed": 10009,
        "steps": 300,
        "decisions": 60
      },
      "pairing": "different"
    },
    {
      "id": "t2-fixture",
      "title": "Gear alignment",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-fixture-ours.mp4",
        "poster": "media/compare/t2-fixture-ours.jpg",
        "duration": 5.5417,
        "seed": 10014,
        "steps": 133,
        "decisions": 12,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-fixture-theirs.mp4",
        "poster": "media/compare/t2-fixture-theirs.jpg",
        "duration": 10.4167,
        "seed": 10014,
        "steps": 250,
        "decisions": 50,
        "outcome": "Failure"
      },
      "description": "Pick up the gear and fit its bore over a post on the white base.",
      "seed": 10014,
      "pairing": "same",
      "task": "precision3",
      "recoveryClip": "gear-seat"
    },
    {
      "id": "u2-tube-3",
      "title": "Tube insertion",
      "benchmark": "UniVTAC",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/u2-tube-3-ours.mp4",
        "poster": "media/compare/u2-tube-3-ours.jpg",
        "duration": 4.556,
        "outcome": "Success",
        "seed": 1000003,
        "steps": 41,
        "decisions": 3
      },
      "theirs": {
        "src": "media/compare/u2-tube-3-theirs.mp4",
        "poster": "media/compare/u2-tube-3-theirs.jpg",
        "duration": 6.611,
        "outcome": "Failure",
        "seed": 1000008,
        "steps": 60,
        "decisions": 12
      },
      "description": "The wrist view shows the tube approaching the small opening in the sloped face.",
      "pairing": "different"
    },
    {
      "id": "o2-light",
      "title": "Light block sorting",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The light block belongs on the blue pad. TacTalent leaves it on yellow.",
      "ours": {
        "src": "media/compare/o2-light-ours.mp4?v=ccf743d676",
        "poster": "media/compare/o2-light-ours.jpg?v=42acd64f6e",
        "duration": 4.688,
        "outcome": "Success",
        "seed": 10012,
        "steps": 75,
        "decisions": 8
      },
      "theirs": {
        "src": "media/compare/o2-light-theirs.mp4",
        "poster": "media/compare/o2-light-theirs.jpg",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 10007,
        "steps": 200,
        "decisions": 40
      },
      "pairing": "different"
    },
    {
      "id": "t2-grip",
      "title": "Golf ball retrieval",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-grip-ours.mp4",
        "poster": "media/compare/t2-grip-ours.jpg",
        "duration": 5.625,
        "seed": 10012,
        "steps": 135,
        "decisions": 12,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-grip-theirs.mp4",
        "poster": "media/compare/t2-grip-theirs.jpg",
        "duration": 19.3333,
        "seed": 10012,
        "steps": 464,
        "decisions": 95,
        "outcome": "Failure"
      },
      "description": "Retrieve the golf ball from the tray.",
      "pairing": "same",
      "task": "recog1",
      "seed": 10012
    },
    {
      "id": "u2-can-63",
      "title": "Can lifting",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-can-63-ours.mp4",
        "poster": "media/compare/u2-can-63-ours.jpg",
        "duration": 6.042,
        "outcome": "Success",
        "seed": 1000063,
        "steps": 73
      },
      "theirs": {
        "src": "media/compare/u2-can-63-theirs.mp4",
        "poster": "media/compare/u2-can-63-theirs.jpg",
        "duration": 10.667,
        "outcome": "Failure",
        "seed": 1000005,
        "steps": 127
      },
      "description": "The can starts on its side. TouchICL lifts it clear of the table and rotates it upright.",
      "pairing": "different"
    },
    {
      "id": "o2-chip",
      "title": "Fragile chip transfer",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both methods place the fragile chip on the dish. The scoring rule accepts a stable placement even before the gripper releases the chip.",
      "seed": 10004,
      "ours": {
        "src": "media/compare/o2-chip-ours.mp4?v=a818e2e074",
        "poster": "media/compare/o2-chip-ours.jpg?v=77e8c01e1a",
        "duration": 5.438,
        "outcome": "Success",
        "seed": 10004,
        "steps": 87,
        "decisions": 10
      },
      "theirs": {
        "src": "media/compare/o2-chip-theirs.mp4",
        "poster": "media/compare/o2-chip-theirs.jpg",
        "duration": 10.875,
        "outcome": "Success",
        "seed": 10004,
        "steps": 175,
        "decisions": 19
      },
      "pairing": "same"
    },
    {
      "id": "hdmi",
      "title": "HDMI insertion",
      "benchmark": "UniVTAC",
      "seed": 1000000,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/hdmi-ours.mp4",
        "poster": "media/compare/hdmi-ours.jpg",
        "duration": 5.417,
        "outcome": "Success",
        "seed": 1000000,
        "steps": 98,
        "decisions": 11
      },
      "theirs": {
        "src": "media/compare/hdmi-theirs.mp4",
        "poster": "media/compare/hdmi-theirs.jpg",
        "duration": 16.667,
        "outcome": "Failure",
        "seed": 1000000,
        "steps": 300,
        "decisions": 60
      },
      "description": "TouchICL seats the plug in 95 commands. TacTalent reaches the 300-command limit.",
      "pairing": "same",
      "recoveryClip": "hdmi-insertion"
    },
    {
      "id": "t2-lock",
      "title": "Key insertion on a conveyor",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-lock-ours.mp4",
        "poster": "media/compare/t2-lock-ours.jpg",
        "duration": 7.125,
        "seed": 10007,
        "steps": 171,
        "decisions": 12,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-lock-theirs.mp4",
        "poster": "media/compare/t2-lock-theirs.jpg",
        "duration": 17.3333,
        "seed": 10007,
        "steps": 416,
        "decisions": 84,
        "outcome": "Failure"
      },
      "description": "Carry a key from the table and guide it into a lock on a conveyor.",
      "seed": 10007,
      "pairing": "same",
      "task": "dynamic5",
      "recoveryClip": "moving-key"
    },
    {
      "id": "weight",
      "title": "Weight sorting",
      "benchmark": "OpenViTac",
      "seed": 10009,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/weight-ours.mp4?v=1e427bf6fd",
        "poster": "media/compare/weight-ours.jpg?v=dc5e10695b",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 10009,
        "steps": 200,
        "decisions": 16
      },
      "theirs": {
        "src": "media/compare/weight-theirs.mp4",
        "poster": "media/compare/weight-theirs.jpg",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 10009,
        "steps": 200,
        "decisions": 40
      },
      "description": "The heavy block belongs on the yellow pad. Neither method sorts it correctly in this trial.",
      "pairing": "same"
    },
    {
      "id": "t2-power",
      "title": "Three-pin plug alignment",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-power-ours.mp4",
        "poster": "media/compare/t2-power-ours.jpg",
        "duration": 2.8333,
        "seed": 10004,
        "steps": 68,
        "decisions": 7,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-power-theirs.mp4",
        "poster": "media/compare/t2-power-theirs.jpg",
        "duration": 11.9583,
        "seed": 10004,
        "steps": 287,
        "decisions": 60,
        "outcome": "Failure"
      },
      "description": "Guide three pins into a socket and check the seated plug.",
      "pairing": "same",
      "task": "precision4",
      "seed": 10004,
      "recoveryClip": "three-pin"
    },
    {
      "id": "u2-hole-3",
      "title": "Hidden-angle insertion",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-hole-3-ours.mp4",
        "poster": "media/compare/u2-hole-3-ours.jpg",
        "duration": 6.364,
        "outcome": "Success",
        "seed": 1000003,
        "steps": 70
      },
      "theirs": {
        "src": "media/compare/u2-hole-3-theirs.mp4",
        "poster": "media/compare/u2-hole-3-theirs.jpg",
        "duration": 6.636,
        "outcome": "Failure",
        "seed": 1000003,
        "steps": 72
      },
      "description": "Watch the two grippers tilt in opposite directions as they probe the purple block.",
      "seed": 1000003,
      "pairing": "same"
    },
    {
      "id": "moving-usb",
      "title": "Moving USB socket",
      "benchmark": "TacMind",
      "seed": 10001,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/moving-usb-ours.mp4",
        "poster": "media/compare/moving-usb-ours.jpg",
        "duration": 8.9583,
        "seed": 10001,
        "steps": 215,
        "decisions": 15,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/moving-usb-theirs.mp4",
        "poster": "media/compare/moving-usb-theirs.jpg",
        "duration": 3.9167,
        "seed": 10001,
        "steps": 94,
        "decisions": 19,
        "outcome": "Success"
      },
      "description": "Bring a held USB plug into line with a traveling socket.",
      "pairing": "same",
      "task": "dynamic2"
    },
    {
      "id": "shelf",
      "title": "Bottle placement",
      "benchmark": "UniVTAC",
      "seed": 1000000,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/shelf-ours.mp4",
        "poster": "media/compare/shelf-ours.jpg",
        "duration": 8.867,
        "outcome": "Success",
        "seed": 1000000,
        "steps": 133,
        "decisions": 6
      },
      "theirs": {
        "src": "media/compare/shelf-theirs.mp4",
        "poster": "media/compare/shelf-theirs.jpg",
        "duration": 12.433,
        "outcome": "Success",
        "seed": 1000000,
        "steps": 187,
        "decisions": 19
      },
      "description": "Both robots place the bottle on the shelf. TouchICL uses 6 model calls and TacTalent uses 19.",
      "pairing": "same"
    },
    {
      "id": "o2-cube",
      "title": "Square slot",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "TouchICL aligns the cube with the square opening and completes the insertion. TacTalent does not.",
      "seed": 10003,
      "ours": {
        "src": "media/compare/o2-cube-ours.mp4?v=5b6bb32006",
        "poster": "media/compare/o2-cube-ours.jpg?v=7bafa85f59",
        "duration": 2.773,
        "outcome": "Success",
        "seed": 10003,
        "steps": 61,
        "decisions": 6
      },
      "theirs": {
        "src": "media/compare/o2-cube-theirs.mp4",
        "poster": "media/compare/o2-cube-theirs.jpg",
        "duration": 13.636,
        "outcome": "Failure",
        "seed": 10003,
        "steps": 300,
        "decisions": 34
      },
      "pairing": "same"
    },
    {
      "id": "t2-keyhole",
      "title": "Tracking a moving lock",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-keyhole-ours.mp4",
        "poster": "media/compare/t2-keyhole-ours.jpg",
        "duration": 5.875,
        "seed": 10004,
        "steps": 141,
        "decisions": 9,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-keyhole-theirs.mp4",
        "poster": "media/compare/t2-keyhole-theirs.jpg",
        "duration": 17.3333,
        "seed": 10004,
        "steps": 416,
        "decisions": 84,
        "outcome": "Failure"
      },
      "description": "Carry a key from the table and guide it into a lock on a conveyor.",
      "pairing": "same",
      "task": "dynamic5",
      "seed": 10004
    },
    {
      "id": "u2-classify-5",
      "title": "Texture sorting",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-classify-5-ours.mp4",
        "poster": "media/compare/u2-classify-5-ours.jpg",
        "duration": 1.182,
        "outcome": "Success",
        "seed": 1000005,
        "steps": 13
      },
      "theirs": {
        "src": "media/compare/u2-classify-5-theirs.mp4",
        "poster": "media/compare/u2-classify-5-theirs.jpg",
        "duration": 14.091,
        "outcome": "Success",
        "seed": 1000005,
        "steps": 154
      },
      "description": "TouchICL moves toward the green pad. GPT-GEAR first visits the red pad before switching to green.",
      "seed": 1000005,
      "pairing": "same"
    },
    {
      "id": "power",
      "title": "Power plug insertion",
      "benchmark": "TacMind",
      "seed": 10001,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/power-ours.mp4",
        "poster": "media/compare/power-ours.jpg",
        "duration": 2.75,
        "seed": 10001,
        "steps": 66,
        "decisions": 5,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/power-theirs.mp4",
        "poster": "media/compare/power-theirs.jpg",
        "duration": 11.9583,
        "seed": 10001,
        "steps": 287,
        "decisions": 58,
        "outcome": "Failure"
      },
      "description": "Guide three pins into a socket and check the seated plug.",
      "pairing": "same",
      "task": "precision4"
    },
    {
      "id": "t2-tube",
      "title": "Moving tube holder",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-tube-ours.mp4",
        "poster": "media/compare/t2-tube-ours.jpg",
        "duration": 7.0,
        "seed": 10015,
        "steps": 168,
        "decisions": 14,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-tube-theirs.mp4",
        "poster": "media/compare/t2-tube-theirs.jpg",
        "duration": 15.4167,
        "seed": 10015,
        "steps": 370,
        "decisions": 84,
        "outcome": "Failure"
      },
      "description": "Transfer a test tube into an angled opening on the moving platform.",
      "pairing": "same",
      "task": "dynamic3",
      "seed": 10015
    },
    {
      "id": "o2-fanta",
      "title": "Empty orange can",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "TouchICL puts the empty orange can in the basket. TacTalent selects the blue can.",
      "seed": 10003,
      "ours": {
        "src": "media/compare/o2-fanta-ours.mp4?v=d10fac55e1",
        "poster": "media/compare/o2-fanta-ours.jpg?v=ba6c0bb763",
        "duration": 5.607,
        "outcome": "Success",
        "seed": 10003,
        "steps": 157,
        "decisions": 14
      },
      "theirs": {
        "src": "media/compare/o2-fanta-theirs.mp4",
        "poster": "media/compare/o2-fanta-theirs.jpg",
        "duration": 14.286,
        "outcome": "Failure",
        "seed": 10003,
        "steps": 400,
        "decisions": 40
      },
      "pairing": "same"
    },
    {
      "id": "key",
      "title": "Key extraction",
      "benchmark": "UniVTAC",
      "seed": 1000002,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/key-ours.mp4",
        "poster": "media/compare/key-ours.jpg",
        "duration": 11.062,
        "outcome": "Success",
        "seed": 1000002,
        "steps": 177,
        "decisions": 15
      },
      "theirs": {
        "src": "media/compare/key-theirs.mp4",
        "poster": "media/compare/key-theirs.jpg",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 1000002,
        "steps": 200,
        "decisions": 40
      },
      "description": "TouchICL pulls the key free. TacTalent reaches the end of its 200-step trial.",
      "pairing": "same"
    },
    {
      "id": "can",
      "title": "Empty can selection",
      "benchmark": "OpenViTac",
      "seed": 10004,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/can-ours.mp4?v=adc95ef23a",
        "poster": "media/compare/can-ours.jpg?v=c4cf9fca9d",
        "duration": 4.846,
        "outcome": "Success",
        "seed": 10004,
        "steps": 126,
        "decisions": 16
      },
      "theirs": {
        "src": "media/compare/can-theirs.mp4",
        "poster": "media/compare/can-theirs.jpg",
        "duration": 15.385,
        "outcome": "Failure",
        "seed": 10004,
        "steps": 400,
        "decisions": 40
      },
      "description": "The blue can is empty. TouchICL puts it in the basket, while TacTalent picks the orange can.",
      "pairing": "same"
    },
    {
      "id": "lift-can",
      "title": "Can lifting",
      "benchmark": "UniVTAC",
      "seed": 1000001,
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/lift-can-ours.mp4",
        "poster": "media/compare/lift-can-ours.jpg",
        "duration": 7.375,
        "outcome": "Success",
        "seed": 1000001,
        "steps": 89
      },
      "theirs": {
        "src": "media/compare/lift-can-theirs.mp4",
        "poster": "media/compare/lift-can-theirs.jpg",
        "duration": 6.75,
        "outcome": "Failure",
        "seed": 1000001,
        "steps": 80
      },
      "description": "TouchICL lifts the can upright. In the GPT-GEAR run, the can stays on the table.",
      "pairing": "same"
    },
    {
      "id": "half",
      "title": "Half-cylinder insertion",
      "benchmark": "OpenViTac",
      "seed": 10010,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/half-ours.mp4?v=916299c192",
        "poster": "media/compare/half-ours.jpg?v=f0d00ad357",
        "duration": 8.545,
        "outcome": "Success",
        "seed": 10010,
        "steps": 188,
        "decisions": 39
      },
      "theirs": {
        "src": "media/compare/half-theirs.mp4",
        "poster": "media/compare/half-theirs.jpg",
        "duration": 13.636,
        "outcome": "Failure",
        "seed": 10010,
        "steps": 300,
        "decisions": 37
      },
      "description": "The gripper has to orient the flat edge of the blue block to match the opening.",
      "pairing": "same"
    },
    {
      "id": "peg",
      "title": "Peg retrieval",
      "benchmark": "TacMind",
      "seed": 10006,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/peg-ours.mp4",
        "poster": "media/compare/peg-ours.jpg",
        "duration": 10.1667,
        "seed": 10006,
        "steps": 244,
        "decisions": 17,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/peg-theirs.mp4",
        "poster": "media/compare/peg-theirs.jpg",
        "duration": 20.625,
        "seed": 10006,
        "steps": 495,
        "decisions": 101,
        "outcome": "Failure"
      },
      "description": "Lift a horizontal peg from the box and turn it upright for insertion.",
      "pairing": "same",
      "task": "recog8"
    },
    {
      "id": "hole",
      "title": "Hidden-angle insertion",
      "benchmark": "UniVTAC",
      "seed": 1000001,
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/hole-ours.mp4",
        "poster": "media/compare/hole-ours.jpg",
        "duration": 5.792,
        "outcome": "Success",
        "seed": 1000001,
        "steps": 70
      },
      "theirs": {
        "src": "media/compare/hole-theirs.mp4",
        "poster": "media/compare/hole-theirs.jpg",
        "duration": 6.833,
        "outcome": "Failure",
        "seed": 1000001,
        "steps": 81
      },
      "description": "Both tubes start upright. The hidden channel inside the purple block slopes to the left.",
      "pairing": "same"
    },
    {
      "id": "hexagon",
      "title": "Hexagon insertion",
      "benchmark": "OpenViTac",
      "seed": 10003,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/hexagon-ours.mp4?v=d30a2301b8",
        "poster": "media/compare/hexagon-ours.jpg?v=d6ad2508be",
        "duration": 3.636,
        "outcome": "Success",
        "seed": 10003,
        "steps": 80,
        "decisions": 8
      },
      "theirs": {
        "src": "media/compare/hexagon-theirs.mp4",
        "poster": "media/compare/hexagon-theirs.jpg",
        "duration": 13.636,
        "outcome": "Failure",
        "seed": 10003,
        "steps": 300,
        "decisions": 32
      },
      "description": "The red block must line up with the hexagonal opening before it can slide into the yellow box.",
      "pairing": "same"
    },
    {
      "id": "tube",
      "title": "Tube insertion",
      "benchmark": "UniVTAC",
      "seed": 1000037,
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/tube-ours.mp4",
        "poster": "media/compare/tube-ours.jpg",
        "duration": 7.167,
        "outcome": "Success",
        "seed": 1000037,
        "steps": 65,
        "decisions": 5
      },
      "theirs": {
        "src": "media/compare/tube-theirs.mp4",
        "poster": "media/compare/tube-theirs.jpg",
        "duration": 6.389,
        "outcome": "Failure",
        "seed": 1000037,
        "steps": 58,
        "decisions": 12
      },
      "description": "A 20 mm tube has to fit into a 20.5 mm hole on an inclined surface.",
      "pairing": "same"
    },
    {
      "id": "u2-can-68",
      "title": "Can lifting",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-can-68-ours.mp4",
        "poster": "media/compare/u2-can-68-ours.jpg",
        "duration": 9.417,
        "outcome": "Success",
        "seed": 1000068,
        "steps": 113
      },
      "theirs": {
        "src": "media/compare/u2-can-68-theirs.mp4",
        "poster": "media/compare/u2-can-68-theirs.jpg",
        "duration": 10.167,
        "outcome": "Failure",
        "seed": 1000068,
        "steps": 121
      },
      "description": "TouchICL lifts and rotates the can. The can falls back onto its side in the GPT-GEAR run.",
      "seed": 1000068,
      "pairing": "same"
    },
    {
      "id": "u2-tube-46",
      "title": "Tube insertion",
      "benchmark": "UniVTAC",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/u2-tube-46-ours.mp4",
        "poster": "media/compare/u2-tube-46-ours.jpg",
        "duration": 5.667,
        "outcome": "Success",
        "seed": 1000046,
        "steps": 51,
        "decisions": 3
      },
      "theirs": {
        "src": "media/compare/u2-tube-46-theirs.mp4",
        "poster": "media/compare/u2-tube-46-theirs.jpg",
        "duration": 6.833,
        "outcome": "Failure",
        "seed": 1000071,
        "steps": 62,
        "decisions": 13
      },
      "description": "The tube and opening differ in diameter by just half a millimeter.",
      "pairing": "different"
    },
    {
      "id": "t2-usb",
      "title": "Moving USB port",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-usb-ours.mp4",
        "poster": "media/compare/t2-usb-ours.jpg",
        "duration": 8.5833,
        "seed": 10004,
        "steps": 206,
        "decisions": 13,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-usb-theirs.mp4",
        "poster": "media/compare/t2-usb-theirs.jpg",
        "duration": 14.2917,
        "seed": 10004,
        "steps": 343,
        "decisions": 69,
        "outcome": "Failure"
      },
      "description": "Bring a held USB plug into line with a traveling socket.",
      "pairing": "same",
      "task": "dynamic2",
      "seed": 10004
    },
    {
      "id": "u2-key-3",
      "title": "Key extraction",
      "benchmark": "UniVTAC",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/u2-key-3-ours.mp4",
        "poster": "media/compare/u2-key-3-ours.jpg",
        "duration": 6.786,
        "outcome": "Success",
        "seed": 1000003,
        "steps": 95,
        "decisions": 6
      },
      "theirs": {
        "src": "media/compare/u2-key-3-theirs.mp4",
        "poster": "media/compare/u2-key-3-theirs.jpg",
        "duration": 14.286,
        "outcome": "Failure",
        "seed": 1000050,
        "steps": 200,
        "decisions": 40
      },
      "description": "The key must rotate before it can slide out of the purple lock.",
      "pairing": "different"
    },
    {
      "id": "o2-drawer",
      "title": "Drawer opening",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both arms pull the upper drawer open. Watch how far the handle travels with each pull.",
      "seed": 10002,
      "ours": {
        "src": "media/compare/o2-drawer-ours.mp4?v=c6dd23bafd",
        "poster": "media/compare/o2-drawer-ours.jpg?v=702e7b6430",
        "duration": 6.0,
        "outcome": "Success",
        "seed": 10002,
        "steps": 72,
        "decisions": 6
      },
      "theirs": {
        "src": "media/compare/o2-drawer-theirs.mp4",
        "poster": "media/compare/o2-drawer-theirs.jpg",
        "duration": 7.333,
        "outcome": "Success",
        "seed": 10002,
        "steps": 88,
        "decisions": 18
      },
      "pairing": "same"
    },
    {
      "id": "u2-shelf-1",
      "title": "Bottle placement",
      "benchmark": "UniVTAC",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/u2-shelf-1-ours.mp4",
        "poster": "media/compare/u2-shelf-1-ours.jpg",
        "duration": 7.5,
        "outcome": "Success",
        "seed": 1000001,
        "steps": 113,
        "decisions": 7
      },
      "theirs": {
        "src": "media/compare/u2-shelf-1-theirs.mp4",
        "poster": "media/compare/u2-shelf-1-theirs.jpg",
        "duration": 14.7,
        "outcome": "Success",
        "seed": 1000006,
        "steps": 221,
        "decisions": 23
      },
      "description": "Both grippers tilt the bottle to fit it through the shelf opening and then stand it upright.",
      "pairing": "different"
    },
    {
      "id": "o2-cylinder",
      "title": "Curved slot",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The flat face of the blue block has to align with the straight edge of the slot.",
      "ours": {
        "src": "media/compare/o2-cylinder-ours.mp4?v=16bc341eb2",
        "poster": "media/compare/o2-cylinder-ours.jpg?v=2505321f37",
        "duration": 2.958,
        "outcome": "Success",
        "seed": 10007,
        "steps": 71,
        "decisions": 9
      },
      "theirs": {
        "src": "media/compare/o2-cylinder-theirs.mp4",
        "poster": "media/compare/o2-cylinder-theirs.jpg",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 10005,
        "steps": 300,
        "decisions": 33
      },
      "pairing": "different"
    },
    {
      "id": "o2-gear",
      "title": "Gear rotation",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both robots seat the red gear on its post and turn the pair.",
      "seed": 10003,
      "ours": {
        "src": "media/compare/o2-gear-ours.mp4?v=d66636c027",
        "poster": "media/compare/o2-gear-ours.jpg?v=34a8d17ee8",
        "duration": 4.312,
        "outcome": "Success",
        "seed": 10003,
        "steps": 69,
        "decisions": 7
      },
      "theirs": {
        "src": "media/compare/o2-gear-theirs.mp4",
        "poster": "media/compare/o2-gear-theirs.jpg",
        "duration": 9.188,
        "outcome": "Success",
        "seed": 10003,
        "steps": 147,
        "decisions": 15
      },
      "pairing": "same"
    },
    {
      "id": "u2-hole-14",
      "title": "Hidden-angle insertion",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-hole-14-ours.mp4",
        "poster": "media/compare/u2-hole-14-ours.jpg",
        "duration": 5.318,
        "outcome": "Success",
        "seed": 1000014,
        "steps": 59
      },
      "theirs": {
        "src": "media/compare/u2-hole-14-theirs.mp4",
        "poster": "media/compare/u2-hole-14-theirs.jpg",
        "duration": 8.182,
        "outcome": "Failure",
        "seed": 1000017,
        "steps": 89
      },
      "description": "The opening is visible from above, but the direction of the channel is hidden inside the block.",
      "pairing": "different"
    },
    {
      "id": "t2-caps",
      "title": "Cap sorting",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-caps-ours.mp4",
        "poster": "media/compare/t2-caps-ours.jpg",
        "duration": 6.9167,
        "seed": 10000,
        "steps": 166,
        "decisions": 11,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-caps-theirs.mp4",
        "poster": "media/compare/t2-caps-theirs.jpg",
        "duration": 20.9167,
        "seed": 10000,
        "steps": 502,
        "decisions": 103,
        "outcome": "Success"
      },
      "description": "Find the ribbed cap in the tray and transfer it to the bowl.",
      "seed": 10000,
      "pairing": "same",
      "task": "recog3"
    },
    {
      "id": "o2-offset",
      "title": "Cube alignment",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Neither cube enters the square opening. The two trials use different seeds.",
      "ours": {
        "src": "media/compare/o2-offset-ours.mp4?v=2cd19ec749",
        "poster": "media/compare/o2-offset-ours.jpg?v=32c746392e",
        "duration": 11.111,
        "outcome": "Failure",
        "seed": 10000,
        "steps": 200,
        "decisions": 21
      },
      "theirs": {
        "src": "media/compare/o2-offset-theirs.mp4",
        "poster": "media/compare/o2-offset-theirs.jpg",
        "duration": 11.111,
        "outcome": "Failure",
        "seed": 10005,
        "steps": 200,
        "decisions": 21
      },
      "pairing": "different"
    },
    {
      "id": "u2-tube-64",
      "title": "Tube insertion",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-tube-64-ours.mp4",
        "poster": "media/compare/u2-tube-64-ours.jpg",
        "duration": 6.611,
        "outcome": "Success",
        "seed": 1000064,
        "steps": 60
      },
      "theirs": {
        "src": "media/compare/u2-tube-64-theirs.mp4",
        "poster": "media/compare/u2-tube-64-theirs.jpg",
        "duration": 5.889,
        "outcome": "Failure",
        "seed": 1000064,
        "steps": 52
      },
      "description": "TouchICL guides the black tube into the inclined opening. The GPT-GEAR trial ends early.",
      "seed": 1000064,
      "pairing": "same"
    },
    {
      "id": "t2-handoff",
      "title": "Key transfer",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-handoff-ours.mp4",
        "poster": "media/compare/t2-handoff-ours.jpg",
        "duration": 6.7917,
        "seed": 10007,
        "steps": 163,
        "decisions": 12,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-handoff-theirs.mp4",
        "poster": "media/compare/t2-handoff-theirs.jpg",
        "duration": 28.1667,
        "seed": 10007,
        "steps": 676,
        "decisions": 137,
        "outcome": "Failure"
      },
      "description": "Withdraw a key from a moving lock and fit it into a fixed one.",
      "pairing": "same",
      "task": "dynamic6",
      "seed": 10007
    },
    {
      "id": "o2-soft",
      "title": "Soft block sorting",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both grippers squeeze the soft block before moving it to the blue pad.",
      "seed": 10001,
      "ours": {
        "src": "media/compare/o2-soft-ours.mp4?v=a35305f9e9",
        "poster": "media/compare/o2-soft-ours.jpg?v=5796a31110",
        "duration": 4.571,
        "outcome": "Success",
        "seed": 10001,
        "steps": 32,
        "decisions": 4
      },
      "theirs": {
        "src": "media/compare/o2-soft-theirs.mp4",
        "poster": "media/compare/o2-soft-theirs.jpg",
        "duration": 4.857,
        "outcome": "Success",
        "seed": 10001,
        "steps": 34,
        "decisions": 7
      },
      "pairing": "same"
    },
    {
      "id": "u2-hdmi-6",
      "title": "HDMI insertion",
      "benchmark": "UniVTAC",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/u2-hdmi-6-ours.mp4",
        "poster": "media/compare/u2-hdmi-6-ours.jpg",
        "duration": 1.389,
        "outcome": "Success",
        "seed": 1000006,
        "steps": 25,
        "decisions": 3
      },
      "theirs": {
        "src": "media/compare/u2-hdmi-6-theirs.mp4",
        "poster": "media/compare/u2-hdmi-6-theirs.jpg",
        "duration": 16.667,
        "outcome": "Failure",
        "seed": 1000002,
        "steps": 300,
        "decisions": 60
      },
      "description": "The socket leaves little room for the plug to move sideways during insertion.",
      "pairing": "different"
    },
    {
      "id": "t2-press",
      "title": "Gear transfer from a belt",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-press-ours.mp4",
        "poster": "media/compare/t2-press-ours.jpg",
        "duration": 8.0,
        "seed": 10011,
        "steps": 192,
        "decisions": 17,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-press-theirs.mp4",
        "poster": "media/compare/t2-press-theirs.jpg",
        "duration": 16.9583,
        "seed": 10011,
        "steps": 407,
        "decisions": 86,
        "outcome": "Failure"
      },
      "description": "Lift a gear from the moving platform and press it onto the table fixture.",
      "pairing": "same",
      "task": "dynamic10",
      "seed": 10011
    },
    {
      "id": "o2-heavy",
      "title": "Heavy block sorting",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The heavy block belongs on the yellow pad. TacTalent moves it to the blue one.",
      "ours": {
        "src": "media/compare/o2-heavy-ours.mp4?v=98432bdcd8",
        "poster": "media/compare/o2-heavy-ours.jpg?v=5dc590897d",
        "duration": 6.071,
        "outcome": "Success",
        "seed": 10013,
        "steps": 85,
        "decisions": 8
      },
      "theirs": {
        "src": "media/compare/o2-heavy-theirs.mp4",
        "poster": "media/compare/o2-heavy-theirs.jpg",
        "duration": 14.286,
        "outcome": "Failure",
        "seed": 10034,
        "steps": 200,
        "decisions": 40
      },
      "pairing": "different"
    },
    {
      "id": "u2-bottle-89",
      "title": "Bottle lifting",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-bottle-89-ours.mp4",
        "poster": "media/compare/u2-bottle-89-ours.jpg",
        "duration": 5.094,
        "outcome": "Success",
        "seed": 1000089,
        "steps": 82
      },
      "theirs": {
        "src": "media/compare/u2-bottle-89-theirs.mp4",
        "poster": "media/compare/u2-bottle-89-theirs.jpg",
        "duration": 15.688,
        "outcome": "Success",
        "seed": 1000004,
        "steps": 250
      },
      "description": "The bottle starts on its side. Both robots raise it upright beside the purple wall.",
      "pairing": "different"
    },
    {
      "id": "t2-flat-peg",
      "title": "Peg rotation in a box",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-flat-peg-ours.mp4",
        "poster": "media/compare/t2-flat-peg-ours.jpg",
        "duration": 7.5,
        "seed": 10003,
        "steps": 180,
        "decisions": 13,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-flat-peg-theirs.mp4",
        "poster": "media/compare/t2-flat-peg-theirs.jpg",
        "duration": 20.625,
        "seed": 10003,
        "steps": 495,
        "decisions": 102,
        "outcome": "Failure"
      },
      "description": "Lift a horizontal peg from the box and turn it upright for insertion.",
      "seed": 10003,
      "pairing": "same",
      "task": "recog8"
    },
    {
      "id": "o2-hex",
      "title": "Hexagonal slot",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The red prism clears the opening on the left. On the right it stays on the lid.",
      "seed": 10007,
      "ours": {
        "src": "media/compare/o2-hex-ours.mp4?v=03260bbcd8",
        "poster": "media/compare/o2-hex-ours.jpg?v=f82f96209d",
        "duration": 3.25,
        "outcome": "Success",
        "seed": 10007,
        "steps": 78,
        "decisions": 6
      },
      "theirs": {
        "src": "media/compare/o2-hex-theirs.mp4",
        "poster": "media/compare/o2-hex-theirs.jpg",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 10007,
        "steps": 300,
        "decisions": 32
      },
      "pairing": "same"
    },
    {
      "id": "t2-hdmi",
      "title": "Moving HDMI port",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-hdmi-ours.mp4",
        "poster": "media/compare/t2-hdmi-ours.jpg",
        "duration": 5.2083,
        "seed": 10017,
        "steps": 125,
        "decisions": 10,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-hdmi-theirs.mp4",
        "poster": "media/compare/t2-hdmi-theirs.jpg",
        "duration": 17.0,
        "seed": 10017,
        "steps": 408,
        "decisions": 84,
        "outcome": "Failure"
      },
      "description": "Pick up the connector and follow the port as it travels along the belt.",
      "seed": 10017,
      "pairing": "same",
      "task": "dynamic7"
    },
    {
      "id": "o2-pepsi",
      "title": "Empty blue can",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both grippers pick out the empty blue can and drop it into the basket.",
      "seed": 10009,
      "ours": {
        "src": "media/compare/o2-pepsi-ours.mp4?v=6f0bd040af",
        "poster": "media/compare/o2-pepsi-ours.jpg?v=0779b0202f",
        "duration": 7.4,
        "outcome": "Success",
        "seed": 10009,
        "steps": 148,
        "decisions": 12
      },
      "theirs": {
        "src": "media/compare/o2-pepsi-theirs.mp4",
        "poster": "media/compare/o2-pepsi-theirs.jpg",
        "duration": 11.9,
        "outcome": "Success",
        "seed": 10009,
        "steps": 238,
        "decisions": 24
      },
      "pairing": "same"
    },
    {
      "id": "o2-regrasp",
      "title": "Grip by texture",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The two blocks look alike. Both grippers use touch to select the rough block on the left.",
      "seed": 10004,
      "ours": {
        "src": "media/compare/o2-regrasp-ours.mp4?v=558bb00d60",
        "poster": "media/compare/o2-regrasp-ours.jpg?v=a0805cc16e",
        "duration": 5.857,
        "outcome": "Success",
        "seed": 10004,
        "steps": 41,
        "decisions": 5
      },
      "theirs": {
        "src": "media/compare/o2-regrasp-theirs.mp4",
        "poster": "media/compare/o2-regrasp-theirs.jpg",
        "duration": 4.714,
        "outcome": "Success",
        "seed": 10004,
        "steps": 33,
        "decisions": 7
      },
      "pairing": "same"
    },
    {
      "id": "u2-can-89",
      "title": "Can lifting",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-can-89-ours.mp4",
        "poster": "media/compare/u2-can-89-ours.jpg",
        "duration": 7.864,
        "outcome": "Success",
        "seed": 1000089,
        "steps": 87
      },
      "theirs": {
        "src": "media/compare/u2-can-89-theirs.mp4",
        "poster": "media/compare/u2-can-89-theirs.jpg",
        "duration": 12.364,
        "outcome": "Failure",
        "seed": 1000014,
        "steps": 135
      },
      "description": "TouchICL rotates the can in its grasp. The can stays on the table in the GPT-GEAR trial.",
      "pairing": "different"
    },
    {
      "id": "t2-gears",
      "title": "Fit a gear to a moving post",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-gears-ours.mp4",
        "poster": "media/compare/t2-gears-ours.jpg",
        "duration": 10.2917,
        "seed": 10001,
        "steps": 247,
        "decisions": 19,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-gears-theirs.mp4",
        "poster": "media/compare/t2-gears-theirs.jpg",
        "duration": 15.8333,
        "seed": 10001,
        "steps": 380,
        "decisions": 85,
        "outcome": "Failure"
      },
      "description": "Line up a gear with its post as the base travels past the arm.",
      "seed": 10001,
      "pairing": "same",
      "task": "dynamic9"
    },
    {
      "id": "o2-smooth",
      "title": "Smooth block sorting",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both robots place the smooth block on the blue pad.",
      "seed": 10005,
      "ours": {
        "src": "media/compare/o2-smooth-ours.mp4?v=f21db35709",
        "poster": "media/compare/o2-smooth-ours.jpg?v=123a65da21",
        "duration": 5.0,
        "outcome": "Success",
        "seed": 10005,
        "steps": 35,
        "decisions": 5
      },
      "theirs": {
        "src": "media/compare/o2-smooth-theirs.mp4",
        "poster": "media/compare/o2-smooth-theirs.jpg",
        "duration": 5.143,
        "outcome": "Success",
        "seed": 10005,
        "steps": 36,
        "decisions": 9
      },
      "pairing": "same"
    },
    {
      "id": "u2-hole-68",
      "title": "Hidden-angle insertion",
      "benchmark": "UniVTAC",
      "baseline": "GPT-GEAR",
      "ours": {
        "src": "media/compare/u2-hole-68-ours.mp4",
        "poster": "media/compare/u2-hole-68-ours.jpg",
        "duration": 5.45,
        "outcome": "Success",
        "seed": 1000068,
        "steps": 55
      },
      "theirs": {
        "src": "media/compare/u2-hole-68-theirs.mp4",
        "poster": "media/compare/u2-hole-68-theirs.jpg",
        "duration": 7.1,
        "outcome": "Failure",
        "seed": 1000068,
        "steps": 70
      },
      "description": "The wrist view follows the tip as the tube tilts inside the block.",
      "seed": 1000068,
      "pairing": "same"
    },
    {
      "id": "t2-threads",
      "title": "Threaded part selection",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-threads-ours.mp4",
        "poster": "media/compare/t2-threads-ours.jpg",
        "duration": 5.0833,
        "seed": 10004,
        "steps": 122,
        "decisions": 6,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-threads-theirs.mp4",
        "poster": "media/compare/t2-threads-theirs.jpg",
        "duration": 4.1667,
        "seed": 10004,
        "steps": 100,
        "decisions": 21,
        "outcome": "Success"
      },
      "description": "Select the cylinder with the most threads from six parts of equal size.",
      "seed": 10004,
      "pairing": "same",
      "task": "recog5",
      "recoveryClip": "thread-count"
    },
    {
      "id": "o2-usb-fit",
      "title": "USB alignment",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both plugs reach the socket. TouchICL completes the insertion in 73 control steps and TacTalent in 190.",
      "seed": 10004,
      "ours": {
        "src": "media/compare/o2-usb-fit-ours.mp4?v=8b19902e8a",
        "poster": "media/compare/o2-usb-fit-ours.jpg?v=4992f6246e",
        "duration": 3.65,
        "outcome": "Success",
        "seed": 10004,
        "steps": 73,
        "decisions": 9
      },
      "theirs": {
        "src": "media/compare/o2-usb-fit-theirs.mp4",
        "poster": "media/compare/o2-usb-fit-theirs.jpg",
        "duration": 9.5,
        "outcome": "Success",
        "seed": 10004,
        "steps": 190,
        "decisions": 38
      },
      "pairing": "same"
    },
    {
      "id": "u2-hdmi-1",
      "title": "HDMI insertion",
      "benchmark": "UniVTAC",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/u2-hdmi-1-ours.mp4",
        "poster": "media/compare/u2-hdmi-1-ours.jpg",
        "duration": 2.8,
        "outcome": "Success",
        "seed": 1000001,
        "steps": 42,
        "decisions": 6
      },
      "theirs": {
        "src": "media/compare/u2-hdmi-1-theirs.mp4",
        "poster": "media/compare/u2-hdmi-1-theirs.jpg",
        "duration": 14.6,
        "outcome": "Success",
        "seed": 1000001,
        "steps": 219,
        "decisions": 44
      },
      "description": "Both plugs seat successfully. TouchICL uses 39 motion commands and TacTalent uses 219.",
      "seed": 1000001,
      "pairing": "same"
    },
    {
      "id": "t2-ball",
      "title": "Golf ball lift",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-ball-ours.mp4",
        "poster": "media/compare/t2-ball-ours.jpg",
        "duration": 3.7083,
        "seed": 10003,
        "steps": 89,
        "decisions": 8,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-ball-theirs.mp4",
        "poster": "media/compare/t2-ball-theirs.jpg",
        "duration": 4.875,
        "seed": 10003,
        "steps": 117,
        "decisions": 24,
        "outcome": "Success"
      },
      "description": "Recenter the fingers after the ball slips back onto the rail.",
      "seed": 10003,
      "pairing": "same",
      "task": "recog10"
    },
    {
      "id": "o2-hard",
      "title": "Hard block sorting",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both robots identify the hard block and move it to the yellow pad.",
      "seed": 10005,
      "ours": {
        "src": "media/compare/o2-hard-ours.mp4?v=35ed425428",
        "poster": "media/compare/o2-hard-ours.jpg?v=b5891d276f",
        "duration": 4.714,
        "outcome": "Success",
        "seed": 10005,
        "steps": 33,
        "decisions": 5
      },
      "theirs": {
        "src": "media/compare/o2-hard-theirs.mp4",
        "poster": "media/compare/o2-hard-theirs.jpg",
        "duration": 4.857,
        "outcome": "Success",
        "seed": 10005,
        "steps": 34,
        "decisions": 7
      },
      "pairing": "same"
    },
    {
      "id": "t2-pickup",
      "title": "Tube pickup from a belt",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-pickup-ours.mp4",
        "poster": "media/compare/t2-pickup-ours.jpg",
        "duration": 6.2917,
        "seed": 10002,
        "steps": 151,
        "decisions": 10,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-pickup-theirs.mp4",
        "poster": "media/compare/t2-pickup-theirs.jpg",
        "duration": 7.375,
        "seed": 10002,
        "steps": 177,
        "decisions": 36,
        "outcome": "Success"
      },
      "description": "Lift a tube from the belt and transfer it to a stationary angled opening.",
      "seed": 10002,
      "pairing": "same",
      "task": "dynamic4"
    },
    {
      "id": "o2-rough",
      "title": "Rough block sorting",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "Both grippers place the rough block on the yellow pad.",
      "seed": 10004,
      "ours": {
        "src": "media/compare/o2-rough-ours.mp4?v=227eca600e",
        "poster": "media/compare/o2-rough-ours.jpg?v=a05194aa40",
        "duration": 5.429,
        "outcome": "Success",
        "seed": 10004,
        "steps": 38,
        "decisions": 5
      },
      "theirs": {
        "src": "media/compare/o2-rough-theirs.mp4",
        "poster": "media/compare/o2-rough-theirs.jpg",
        "duration": 5.0,
        "outcome": "Success",
        "seed": 10004,
        "steps": 35,
        "decisions": 7
      },
      "pairing": "same"
    },
    {
      "id": "t2-nut",
      "title": "Nut selection",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-nut-ours.mp4",
        "poster": "media/compare/t2-nut-ours.jpg",
        "duration": 3.7917,
        "seed": 10003,
        "steps": 91,
        "decisions": 8,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-nut-theirs.mp4",
        "poster": "media/compare/t2-nut-theirs.jpg",
        "duration": 4.5,
        "seed": 10003,
        "steps": 108,
        "decisions": 22,
        "outcome": "Success"
      },
      "description": "Select the larger of two nuts from a compartment tray.",
      "seed": 10003,
      "pairing": "same",
      "task": "recog0"
    },
    {
      "id": "o2-cube-turn",
      "title": "Cube reorientation",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "TouchICL inserts the cube through the square opening. TacTalent keeps the cube above the lid.",
      "seed": 10009,
      "ours": {
        "src": "media/compare/o2-cube-turn-ours.mp4?v=facce19aa5",
        "poster": "media/compare/o2-cube-turn-ours.jpg?v=c3ea2c008a",
        "duration": 6.65,
        "outcome": "Success",
        "seed": 10009,
        "steps": 133,
        "decisions": 18
      },
      "theirs": {
        "src": "media/compare/o2-cube-turn-theirs.mp4",
        "poster": "media/compare/o2-cube-turn-theirs.jpg",
        "duration": 10.0,
        "outcome": "Failure",
        "seed": 10009,
        "steps": 200,
        "decisions": 35
      },
      "pairing": "same"
    },
    {
      "id": "t2-shape",
      "title": "Sawtooth token selection",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-shape-ours.mp4",
        "poster": "media/compare/t2-shape-ours.jpg",
        "duration": 3.875,
        "seed": 10013,
        "steps": 93,
        "decisions": 9,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-shape-theirs.mp4",
        "poster": "media/compare/t2-shape-theirs.jpg",
        "duration": 2.8333,
        "seed": 10013,
        "steps": 68,
        "decisions": 14,
        "outcome": "Success"
      },
      "description": "Lift the token with a sawtooth edge and place it on the round mat.",
      "seed": 10013,
      "pairing": "same",
      "task": "recog2"
    },
    {
      "id": "o2-half",
      "title": "Half cylinder alignment",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "TacTalent inserts the half cylinder in 238 control steps. TouchICL reaches the 300-step limit without a successful insertion.",
      "seed": 10011,
      "ours": {
        "src": "media/compare/o2-half-ours.mp4?v=c36557d9dc",
        "poster": "media/compare/o2-half-ours.jpg?v=b6b86748f2",
        "duration": 15.0,
        "outcome": "Failure",
        "seed": 10011,
        "steps": 300,
        "decisions": 28
      },
      "theirs": {
        "src": "media/compare/o2-half-theirs.mp4",
        "poster": "media/compare/o2-half-theirs.jpg",
        "duration": 11.9,
        "outcome": "Success",
        "seed": 10011,
        "steps": 238,
        "decisions": 24
      },
      "pairing": "same"
    },
    {
      "id": "t2-plug",
      "title": "Power socket insertion",
      "benchmark": "TacMind",
      "baseline": "TacTalent",
      "ours": {
        "src": "media/compare/t2-plug-ours.mp4",
        "poster": "media/compare/t2-plug-ours.jpg",
        "duration": 1.75,
        "seed": 10002,
        "steps": 42,
        "decisions": 3,
        "outcome": "Success"
      },
      "theirs": {
        "src": "media/compare/t2-plug-theirs.mp4",
        "poster": "media/compare/t2-plug-theirs.jpg",
        "duration": 11.9583,
        "seed": 10002,
        "steps": 287,
        "decisions": 78,
        "outcome": "Failure"
      },
      "description": "Guide three pins into a socket and check the seated plug.",
      "seed": 10002,
      "pairing": "same",
      "task": "precision4"
    },
    {
      "id": "o2-mesh",
      "title": "Meshing two gears",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The gears start in different positions. Both grippers align the bore with the spindle and turn the pair.",
      "ours": {
        "src": "media/compare/o2-mesh-ours.mp4?v=99fb90a1d2",
        "poster": "media/compare/o2-mesh-ours.jpg?v=3f0a2ece1b",
        "duration": 4.05,
        "outcome": "Success",
        "seed": 10001,
        "steps": 81,
        "decisions": 9
      },
      "theirs": {
        "src": "media/compare/o2-mesh-theirs.mp4",
        "poster": "media/compare/o2-mesh-theirs.jpg",
        "duration": 11.05,
        "outcome": "Success",
        "seed": 10026,
        "steps": 221,
        "decisions": 23
      },
      "pairing": "different"
    },
    {
      "id": "o2-prism",
      "title": "Prism alignment",
      "benchmark": "OpenViTac",
      "baseline": "TacTalent",
      "description": "The red prism slides through the hexagonal slot on the left and catches at the opening on the right.",
      "ours": {
        "src": "media/compare/o2-prism-ours.mp4?v=37cb35bb00",
        "poster": "media/compare/o2-prism-ours.jpg?v=7ebc4b08ec",
        "duration": 6.042,
        "outcome": "Success",
        "seed": 10010,
        "steps": 145,
        "decisions": 16
      },
      "theirs": {
        "src": "media/compare/o2-prism-theirs.mp4",
        "poster": "media/compare/o2-prism-theirs.jpg",
        "duration": 12.5,
        "outcome": "Failure",
        "seed": 10020,
        "steps": 300,
        "decisions": 31
      },
      "pairing": "different"
    }
  ],
  "demos": [
    {
      "id": "demo-gear",
      "title": "Gear assembly",
      "description": "The demonstrator guides the gray gear onto the center shaft beside the white gear.",
      "robot": "RealMan",
      "category": "Demonstration",
      "collection": "TouchICL demonstrations",
      "view": "External",
      "speed": 2,
      "src": "media/real/demo-gear.mp4",
      "poster": "media/real/demo-gear.jpg",
      "duration": 12.75,
      "demo": true,
      "views": {
        "wrist": {
          "src": "media/real/demo-gear-wrist.mp4",
          "poster": "media/real/demo-gear-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/demo-gear-wrist.mp4",
        "poster": "media/real/demo-gear-wrist.jpg"
      },
      "highlightDemo": true,
      "original": true
    },
    {
      "id": "demo-ram",
      "title": "Memory installation",
      "description": "The demonstrator picks up a memory module from its foam support and lowers it into the first slot.",
      "robot": "RealMan",
      "category": "Demonstration",
      "collection": "TouchICL demonstrations",
      "view": "External",
      "speed": 3,
      "src": "media/real/demo-ram.mp4",
      "poster": "media/real/demo-ram.jpg",
      "duration": 17.667,
      "demo": true,
      "views": {
        "wrist": {
          "src": "media/real/demo-ram-wrist.mp4",
          "poster": "media/real/demo-ram-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/demo-ram-wrist.mp4",
        "poster": "media/real/demo-ram-wrist.jpg"
      },
      "highlightDemo": true,
      "original": true
    },
    {
      "id": "demo-dish",
      "title": "Dish wiping",
      "description": "The gripper picks up a blue cloth, wipes the inside of the metal dish and puts the cloth back down.",
      "robot": "RealMan",
      "category": "Demonstration",
      "collection": "TouchICL demonstrations",
      "view": "External",
      "speed": 2,
      "src": "media/real/demo-dish.mp4",
      "poster": "media/real/demo-dish.jpg",
      "duration": 15,
      "demo": true,
      "views": {
        "wrist": {
          "src": "media/real/demo-dish-wrist.mp4",
          "poster": "media/real/demo-dish-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/demo-dish-wrist.mp4",
        "poster": "media/real/demo-dish-wrist.jpg"
      },
      "original": true,
      "highlightDemo": true
    },
    {
      "id": "demo-board",
      "title": "Whiteboard erasing",
      "description": "A guided sweep clears the handwritten project name from the board.",
      "robot": "RealMan",
      "category": "Demonstration",
      "collection": "TouchICL demonstrations",
      "view": "External",
      "speed": 3,
      "src": "media/real/demo-board.mp4",
      "poster": "media/real/demo-board.jpg",
      "duration": 16.667,
      "demo": true,
      "views": {
        "wrist": {
          "src": "media/real/demo-board-wrist.mp4",
          "poster": "media/real/demo-board-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/demo-board-wrist.mp4",
        "poster": "media/real/demo-board-wrist.jpg"
      },
      "highlightDemo": true,
      "original": true
    },
    {
      "id": "demo-key",
      "title": "Key extraction",
      "description": "The gripper closes on the key, turns it and lifts it out of the lock.",
      "robot": "RealMan",
      "category": "Demonstration",
      "collection": "TouchICL demonstrations",
      "view": "External",
      "speed": 2,
      "src": "media/real/demo-key.mp4",
      "poster": "media/real/demo-key.jpg",
      "duration": 13.0,
      "demo": true,
      "views": {
        "wrist": {
          "src": "media/real/demo-key-wrist.mp4",
          "poster": "media/real/demo-key-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/demo-key-wrist.mp4",
        "poster": "media/real/demo-key-wrist.jpg"
      },
      "highlightDemo": true,
      "original": true
    },
    {
      "id": "demo-archive-pen-to-cup",
      "title": "Pen into a cup",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 17.4 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 1,
      "duration": 17.417,
      "views": {
        "wrist": {
          "src": "media/real/examples/pen-to-cup-wrist.mp4",
          "poster": "media/real/examples/pen-to-cup-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/pen-to-cup-wrist.mp4",
        "poster": "media/real/examples/pen-to-cup-wrist.jpg"
      },
      "highlightDemo": true,
      "src": "media/real/examples/pen-to-cup.mp4",
      "poster": "media/real/examples/pen-to-cup.jpg"
    },
    {
      "id": "demo-archive-fold-tshirt",
      "title": "Folding a T-shirt",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 94.3 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 6,
      "duration": 15.708,
      "views": {
        "wrist": {
          "src": "media/real/examples/fold-tshirt-wrist.mp4",
          "poster": "media/real/examples/fold-tshirt-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/fold-tshirt-wrist.mp4",
        "poster": "media/real/examples/fold-tshirt-wrist.jpg"
      },
      "highlightDemo": true,
      "src": "media/real/examples/fold-tshirt.mp4",
      "poster": "media/real/examples/fold-tshirt.jpg"
    },
    {
      "id": "demo-archive-insert-plug",
      "title": "Plug insertion",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 49.4 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 3,
      "duration": 16.458,
      "views": {
        "wrist": {
          "src": "media/real/examples/insert-plug-wrist.mp4",
          "poster": "media/real/examples/insert-plug-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/insert-plug-wrist.mp4",
        "poster": "media/real/examples/insert-plug-wrist.jpg"
      },
      "highlightDemo": true,
      "src": "media/real/examples/insert-plug.mp4",
      "poster": "media/real/examples/insert-plug.jpg"
    },
    {
      "id": "demo-archive-tidy-toolbox",
      "title": "Organizing a toolbox",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 101.9 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 6,
      "duration": 16.958,
      "views": {
        "wrist": {
          "src": "media/real/examples/tidy-toolbox-wrist.mp4",
          "poster": "media/real/examples/tidy-toolbox-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/tidy-toolbox-wrist.mp4",
        "poster": "media/real/examples/tidy-toolbox-wrist.jpg"
      },
      "highlightDemo": true,
      "src": "media/real/examples/tidy-toolbox.mp4",
      "poster": "media/real/examples/tidy-toolbox.jpg"
    },
    {
      "id": "demo-archive-thread-ties",
      "title": "Threading a cable tie",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the right wrist camera. 80.4 s recorded.",
      "view": "Overhead",
      "arm": "Right",
      "speed": 6,
      "duration": 13.375,
      "views": {
        "wrist": {
          "src": "media/real/examples/thread-ties-wrist.mp4",
          "poster": "media/real/examples/thread-ties-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/thread-ties-wrist.mp4",
        "poster": "media/real/examples/thread-ties-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/thread-ties.mp4",
      "poster": "media/real/examples/thread-ties.jpg"
    },
    {
      "id": "demo-archive-stack-three-cup",
      "title": "Stacking three cups",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 24.5 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 2,
      "duration": 12.25,
      "views": {
        "wrist": {
          "src": "media/real/examples/stack-three-cup-wrist.mp4",
          "poster": "media/real/examples/stack-three-cup-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/stack-three-cup-wrist.mp4",
        "poster": "media/real/examples/stack-three-cup-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/stack-three-cup.mp4",
      "poster": "media/real/examples/stack-three-cup.jpg"
    },
    {
      "id": "demo-archive-pen-to-pencilcase",
      "title": "Packing a pencil case",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 115.5 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 8,
      "duration": 14.458,
      "views": {
        "wrist": {
          "src": "media/real/examples/pen-to-pencilcase-wrist.mp4",
          "poster": "media/real/examples/pen-to-pencilcase-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/pen-to-pencilcase-wrist.mp4",
        "poster": "media/real/examples/pen-to-pencilcase-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/pen-to-pencilcase.mp4",
      "poster": "media/real/examples/pen-to-pencilcase.jpg"
    },
    {
      "id": "demo-archive-pack-iphone15",
      "title": "Packing an iPhone",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 49.8 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 3,
      "duration": 16.583,
      "views": {
        "wrist": {
          "src": "media/real/examples/pack-iphone15-wrist.mp4",
          "poster": "media/real/examples/pack-iphone15-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/pack-iphone15-wrist.mp4",
        "poster": "media/real/examples/pack-iphone15-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/pack-iphone15.mp4",
      "poster": "media/real/examples/pack-iphone15.jpg"
    },
    {
      "id": "demo-archive-assembling-box",
      "title": "Assembling a carton",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the right wrist camera. 146.0 s recorded.",
      "view": "Overhead",
      "arm": "Right",
      "speed": 10,
      "duration": 14.583,
      "views": {
        "wrist": {
          "src": "media/real/examples/assembling-box-wrist.mp4",
          "poster": "media/real/examples/assembling-box-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/assembling-box-wrist.mp4",
        "poster": "media/real/examples/assembling-box-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/assembling-box.mp4",
      "poster": "media/real/examples/assembling-box.jpg"
    },
    {
      "id": "demo-archive-setup-lamp",
      "title": "Setting up a lamp",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 66.5 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 4,
      "duration": 16.625,
      "views": {
        "wrist": {
          "src": "media/real/examples/setup-lamp-wrist.mp4",
          "poster": "media/real/examples/setup-lamp-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/setup-lamp-wrist.mp4",
        "poster": "media/real/examples/setup-lamp-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/setup-lamp.mp4",
      "poster": "media/real/examples/setup-lamp.jpg"
    },
    {
      "id": "demo-archive-fold-towel",
      "title": "Folding a towel",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 136.7 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 8,
      "duration": 17.083,
      "views": {
        "wrist": {
          "src": "media/real/examples/fold-towel-wrist.mp4",
          "poster": "media/real/examples/fold-towel-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/fold-towel-wrist.mp4",
        "poster": "media/real/examples/fold-towel-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/fold-towel.mp4",
      "poster": "media/real/examples/fold-towel.jpg"
    },
    {
      "id": "demo-archive-tube-to-holder",
      "title": "Loading a test tube rack",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 102.7 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 6,
      "duration": 17.125,
      "views": {
        "wrist": {
          "src": "media/real/examples/tube-to-holder-wrist.mp4",
          "poster": "media/real/examples/tube-to-holder-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/tube-to-holder-wrist.mp4",
        "poster": "media/real/examples/tube-to-holder-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/tube-to-holder.mp4",
      "poster": "media/real/examples/tube-to-holder.jpg"
    },
    {
      "id": "demo-archive-cup-to-plate",
      "title": "Cup on a plate",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 27.9 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 2,
      "duration": 13.958,
      "views": {
        "wrist": {
          "src": "media/real/examples/cup-to-plate-wrist.mp4",
          "poster": "media/real/examples/cup-to-plate-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/cup-to-plate-wrist.mp4",
        "poster": "media/real/examples/cup-to-plate-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/cup-to-plate.mp4",
      "poster": "media/real/examples/cup-to-plate.jpg"
    },
    {
      "id": "demo-archive-tidy-student-desk",
      "title": "Tidying a desk",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 237.5 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 15,
      "duration": 15.833,
      "views": {
        "wrist": {
          "src": "media/real/examples/tidy-student-desk-wrist.mp4",
          "poster": "media/real/examples/tidy-student-desk-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/tidy-student-desk-wrist.mp4",
        "poster": "media/real/examples/tidy-student-desk-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/tidy-student-desk.mp4",
      "poster": "media/real/examples/tidy-student-desk.jpg"
    },
    {
      "id": "demo-archive-bag-into-storage-box",
      "title": "Stowing a bag",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 102.1 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 6,
      "duration": 17.0,
      "views": {
        "wrist": {
          "src": "media/real/examples/bag-into-storage-box-wrist.mp4",
          "poster": "media/real/examples/bag-into-storage-box-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/bag-into-storage-box-wrist.mp4",
        "poster": "media/real/examples/bag-into-storage-box-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/bag-into-storage-box.mp4",
      "poster": "media/real/examples/bag-into-storage-box.jpg"
    },
    {
      "id": "demo-archive-tidy-stationery",
      "title": "Sorting stationery",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 159.2 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 10,
      "duration": 15.917,
      "views": {
        "wrist": {
          "src": "media/real/examples/tidy-stationery-wrist.mp4",
          "poster": "media/real/examples/tidy-stationery-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/tidy-stationery-wrist.mp4",
        "poster": "media/real/examples/tidy-stationery-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/tidy-stationery.mp4",
      "poster": "media/real/examples/tidy-stationery.jpg"
    },
    {
      "id": "demo-archive-pencilbag-to-tote",
      "title": "Pencil case into a tote",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 27.5 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 2,
      "duration": 13.75,
      "views": {
        "wrist": {
          "src": "media/real/examples/pencilbag-to-tote-wrist.mp4",
          "poster": "media/real/examples/pencilbag-to-tote-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/pencilbag-to-tote-wrist.mp4",
        "poster": "media/real/examples/pencilbag-to-tote-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/pencilbag-to-tote.mp4",
      "poster": "media/real/examples/pencilbag-to-tote.jpg"
    },
    {
      "id": "demo-archive-pack-canvas-bag",
      "title": "Packing a canvas bag",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 212.9 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 12,
      "duration": 17.75,
      "views": {
        "wrist": {
          "src": "media/real/examples/pack-canvas-bag-wrist.mp4",
          "poster": "media/real/examples/pack-canvas-bag-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/pack-canvas-bag-wrist.mp4",
        "poster": "media/real/examples/pack-canvas-bag-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/pack-canvas-bag.mp4",
      "poster": "media/real/examples/pack-canvas-bag.jpg"
    },
    {
      "id": "demo-archive-bottle",
      "title": "Bottle into a basket",
      "category": "Demonstration",
      "collection": "RealMan archive",
      "robot": "RealMan",
      "demo": true,
      "description": "Overhead view with the left wrist camera. 27.9 s recorded.",
      "view": "Overhead",
      "arm": "Left",
      "speed": 2,
      "duration": 13.917,
      "views": {
        "wrist": {
          "src": "media/real/examples/bottle-wrist.mp4",
          "poster": "media/real/examples/bottle-wrist.jpg"
        }
      },
      "inset": {
        "src": "media/real/examples/bottle-wrist.mp4",
        "poster": "media/real/examples/bottle-wrist.jpg"
      },
      "highlightDemo": false,
      "src": "media/real/examples/bottle.mp4",
      "poster": "media/real/examples/bottle.jpg"
    }
  ],
  "featured": [
    "plate-05",
    "gear-05",
    "usb-retry",
    "golf-regrasp",
    "board-01",
    "unlock-04",
    "key-removal",
    "gear-08",
    "hdmi-insertion",
    "moving-key",
    "gear-06",
    "can-lift",
    "thread-count",
    "gear-03",
    "gear-seat",
    "unlock-05",
    "usb-insertion",
    "gear-07",
    "board-02",
    "board-03",
    "board-04",
    "board-05",
    "plate-01",
    "plate-02",
    "cups-01"
  ],
  "trios": [
    {
      "benchmark": "OpenViTac",
      "title": "Cube alignment",
      "id": "openvitac-insert_block_v2_cube_layout_014-10004",
      "seed": 10004,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_014-10004-0.mp4?v=7a6ed28f54",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_014-10004-0.webp?v=288d425fe6",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_014-10004-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_014-10004-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_014-10004-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_014-10004-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "HDMI insertion",
      "id": "univtac-insert_hdmi-1000002",
      "seed": 1000002,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_hdmi-1000002-0.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_hdmi-1000002-1.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000002-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_hdmi-1000002-2.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving gear mount",
      "id": "tacmind-dynamic9-10002",
      "seed": 10002,
      "task": "dynamic9",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic9-10002-0.mp4",
          "poster": "media/trios/tacmind-dynamic9-10002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic9-10002-1.mp4",
          "poster": "media/trios/tacmind-dynamic9-10002-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic9-10002-2.mp4",
          "poster": "media/trios/tacmind-dynamic9-10002-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Gear placement",
      "id": "tacmind-precision3-10014",
      "seed": 10014,
      "task": "precision3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision3-10014-0.mp4",
          "poster": "media/trios/tacmind-precision3-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision3-10014-1.mp4",
          "poster": "media/trios/tacmind-precision3-10014-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision3-10014-2.mp4",
          "poster": "media/trios/tacmind-precision3-10014-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving HDMI port",
      "id": "tacmind-dynamic7-10017",
      "seed": 10017,
      "task": "dynamic7",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic7-10017-0.mp4",
          "poster": "media/trios/tacmind-dynamic7-10017-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic7-10017-1.mp4",
          "poster": "media/trios/tacmind-dynamic7-10017-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic7-10017-2.mp4",
          "poster": "media/trios/tacmind-dynamic7-10017-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Gear from a conveyor",
      "id": "tacmind-dynamic10-10003",
      "seed": 10003,
      "task": "dynamic10",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic10-10003-0.mp4",
          "poster": "media/trios/tacmind-dynamic10-10003-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic10-10003-1.mp4",
          "poster": "media/trios/tacmind-dynamic10-10003-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic10-10003-2.mp4",
          "poster": "media/trios/tacmind-dynamic10-10003-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Key insertion",
      "id": "tacmind-precision1-10014",
      "seed": 10014,
      "task": "precision1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision1-10014-0.mp4",
          "poster": "media/trios/tacmind-precision1-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision1-10014-1.mp4",
          "poster": "media/trios/tacmind-precision1-10014-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision1-10014-2.mp4",
          "poster": "media/trios/tacmind-precision1-10014-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving power socket",
      "id": "tacmind-dynamic0-10005",
      "seed": 10005,
      "task": "dynamic0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic0-10005-0.mp4",
          "poster": "media/trios/tacmind-dynamic0-10005-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic0-10005-1.mp4",
          "poster": "media/trios/tacmind-dynamic0-10005-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic0-10005-2.mp4",
          "poster": "media/trios/tacmind-dynamic0-10005-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Peg reorientation",
      "id": "tacmind-recog8-10004",
      "seed": 10004,
      "task": "recog8",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog8-10004-0.mp4",
          "poster": "media/trios/tacmind-recog8-10004-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog8-10004-1.mp4",
          "poster": "media/trios/tacmind-recog8-10004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog8-10004-2.mp4",
          "poster": "media/trios/tacmind-recog8-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Three-pin plug",
      "id": "tacmind-precision4-10004",
      "seed": 10004,
      "task": "precision4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision4-10004-0.mp4",
          "poster": "media/trios/tacmind-precision4-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision4-10004-1.mp4",
          "poster": "media/trios/tacmind-precision4-10004-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision4-10004-2.mp4",
          "poster": "media/trios/tacmind-precision4-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving keyhole",
      "id": "tacmind-dynamic5-10012",
      "seed": 10012,
      "task": "dynamic5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic5-10012-0.mp4",
          "poster": "media/trios/tacmind-dynamic5-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic5-10012-1.mp4",
          "poster": "media/trios/tacmind-dynamic5-10012-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic5-10012-2.mp4",
          "poster": "media/trios/tacmind-dynamic5-10012-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "USB transfer",
      "id": "openvitac-insert_usb-10009",
      "seed": 10009,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_usb-10009-0.mp4",
          "poster": "media/trios/openvitac-insert_usb-10009-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_usb-10009-1.mp4",
          "poster": "media/trios/openvitac-insert_usb-10009-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_usb-10009-2.mp4",
          "poster": "media/trios/openvitac-insert_usb-10009-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Empty can selection",
      "id": "openvitac-can_empty_select_pepsi-10037",
      "seed": 10037,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-can_empty_select_pepsi-10037-0.mp4",
          "poster": "media/trios/openvitac-can_empty_select_pepsi-10037-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-can_empty_select_pepsi-10037-1.mp4",
          "poster": "media/trios/openvitac-can_empty_select_pepsi-10037-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-can_empty_select_pepsi-10037-2.mp4",
          "poster": "media/trios/openvitac-can_empty_select_pepsi-10037-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Meshing two gears",
      "id": "openvitac-turn_gear_pair-10030",
      "seed": 10030,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-turn_gear_pair-10030-0.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10030-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-turn_gear_pair-10030-1.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10030-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-turn_gear_pair-10030-2.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10030-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Hexagonal slot",
      "id": "openvitac-insert_block_v2_hexagon_layout_014-10013",
      "seed": 10013,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10013-0.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10013-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10013-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10013-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10013-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10013-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Weight sorting",
      "id": "openvitac-weight_classify_heavy-10038",
      "seed": 10038,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-weight_classify_heavy-10038-0.mp4",
          "poster": "media/trios/openvitac-weight_classify_heavy-10038-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-weight_classify_heavy-10038-1.mp4",
          "poster": "media/trios/openvitac-weight_classify_heavy-10038-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-weight_classify_heavy-10038-2.mp4",
          "poster": "media/trios/openvitac-weight_classify_heavy-10038-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Fragile chip transfer",
      "id": "openvitac-grasp_fragile_chip-10008",
      "seed": 10008,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-grasp_fragile_chip-10008-0.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10008-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-grasp_fragile_chip-10008-1.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10008-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-grasp_fragile_chip-10008-2.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10008-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Half cylinder insertion",
      "id": "openvitac-insert_block_v2_half_cylinder_layout_132-10005",
      "seed": 10005,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10005-0.mp4?v=ddc0d44c89",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10005-0.webp?v=a1bc2c11b3",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10005-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10005-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10005-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10005-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Cube insertion",
      "id": "openvitac-insert_block_v1_cube_layout_132-10016",
      "seed": 10016,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_132-10016-0.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_132-10016-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_132-10016-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_132-10016-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_132-10016-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_132-10016-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Drawer opening",
      "id": "openvitac-pull_drawer-10039",
      "seed": 10039,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-pull_drawer-10039-0.mp4?v=b19de4bcac",
          "poster": "media/trios/openvitac-pull_drawer-10039-0.webp?v=3933710faf",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-pull_drawer-10039-1.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10039-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-pull_drawer-10039-2.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10039-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Hardness sorting",
      "id": "openvitac-hardness_classify_hard-10026",
      "seed": 10026,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-hardness_classify_hard-10026-0.mp4",
          "poster": "media/trios/openvitac-hardness_classify_hard-10026-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-hardness_classify_hard-10026-1.mp4",
          "poster": "media/trios/openvitac-hardness_classify_hard-10026-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-hardness_classify_hard-10026-2.mp4",
          "poster": "media/trios/openvitac-hardness_classify_hard-10026-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Rough block retrieval",
      "id": "openvitac-roughness_regrasp_left-10008",
      "seed": 10008,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-roughness_regrasp_left-10008-0.mp4",
          "poster": "media/trios/openvitac-roughness_regrasp_left-10008-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-roughness_regrasp_left-10008-1.mp4",
          "poster": "media/trios/openvitac-roughness_regrasp_left-10008-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-roughness_regrasp_left-10008-2.mp4",
          "poster": "media/trios/openvitac-roughness_regrasp_left-10008-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Surface sorting",
      "id": "openvitac-roughness_classify_smooth-10015",
      "seed": 10015,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-roughness_classify_smooth-10015-0.mp4",
          "poster": "media/trios/openvitac-roughness_classify_smooth-10015-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-roughness_classify_smooth-10015-1.mp4",
          "poster": "media/trios/openvitac-roughness_classify_smooth-10015-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-roughness_classify_smooth-10015-2.mp4",
          "poster": "media/trios/openvitac-roughness_classify_smooth-10015-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "USB transfer",
      "id": "openvitac-insert_usb-10026",
      "seed": 10026,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_usb-10026-0.mp4",
          "poster": "media/trios/openvitac-insert_usb-10026-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_usb-10026-1.mp4",
          "poster": "media/trios/openvitac-insert_usb-10026-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_usb-10026-2.mp4",
          "poster": "media/trios/openvitac-insert_usb-10026-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Cube alignment",
      "id": "openvitac-insert_block_v2_cube_layout_014-10002",
      "seed": 10002,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_014-10002-0.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_014-10002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_014-10002-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_014-10002-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_014-10002-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_014-10002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Empty can selection",
      "id": "openvitac-can_empty_select_pepsi-10014",
      "seed": 10014,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-can_empty_select_pepsi-10014-0.mp4",
          "poster": "media/trios/openvitac-can_empty_select_pepsi-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-can_empty_select_pepsi-10014-1.mp4",
          "poster": "media/trios/openvitac-can_empty_select_pepsi-10014-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-can_empty_select_pepsi-10014-2.mp4",
          "poster": "media/trios/openvitac-can_empty_select_pepsi-10014-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Meshing two gears",
      "id": "openvitac-turn_gear_pair-10011",
      "seed": 10011,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-turn_gear_pair-10011-0.mp4?v=221bff7194",
          "poster": "media/trios/openvitac-turn_gear_pair-10011-0.webp?v=d788db73d0",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-turn_gear_pair-10011-1.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10011-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-turn_gear_pair-10011-2.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10011-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Hexagonal slot",
      "id": "openvitac-insert_block_v2_hexagon_layout_014-10017",
      "seed": 10017,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10017-0.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10017-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10017-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10017-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10017-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_014-10017-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Weight sorting",
      "id": "openvitac-weight_classify_light-10000",
      "seed": 10000,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-weight_classify_light-10000-0.mp4",
          "poster": "media/trios/openvitac-weight_classify_light-10000-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-weight_classify_light-10000-1.mp4",
          "poster": "media/trios/openvitac-weight_classify_light-10000-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-weight_classify_light-10000-2.mp4",
          "poster": "media/trios/openvitac-weight_classify_light-10000-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Fragile chip transfer",
      "id": "openvitac-grasp_fragile_chip-10006",
      "seed": 10006,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-grasp_fragile_chip-10006-0.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10006-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-grasp_fragile_chip-10006-1.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10006-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-grasp_fragile_chip-10006-2.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10006-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Half cylinder insertion",
      "id": "openvitac-insert_block_v2_half_cylinder_layout_014-10016",
      "seed": 10016,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_014-10016-0.mp4?v=a672658ed5",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_014-10016-0.webp?v=3cc0db3272",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_014-10016-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_014-10016-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_014-10016-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_014-10016-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Cube insertion",
      "id": "openvitac-insert_block_v1_cube_layout_014-10003",
      "seed": 10003,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_014-10003-0.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_014-10003-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_014-10003-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_014-10003-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_014-10003-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_014-10003-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Drawer opening",
      "id": "openvitac-pull_drawer-10004",
      "seed": 10004,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-pull_drawer-10004-0.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-pull_drawer-10004-1.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-pull_drawer-10004-2.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Hardness sorting",
      "id": "openvitac-hardness_classify_hard-10003",
      "seed": 10003,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-hardness_classify_hard-10003-0.mp4",
          "poster": "media/trios/openvitac-hardness_classify_hard-10003-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-hardness_classify_hard-10003-1.mp4",
          "poster": "media/trios/openvitac-hardness_classify_hard-10003-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-hardness_classify_hard-10003-2.mp4",
          "poster": "media/trios/openvitac-hardness_classify_hard-10003-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Rough block retrieval",
      "id": "openvitac-roughness_regrasp_left-10002",
      "seed": 10002,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-roughness_regrasp_left-10002-0.mp4",
          "poster": "media/trios/openvitac-roughness_regrasp_left-10002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-roughness_regrasp_left-10002-1.mp4",
          "poster": "media/trios/openvitac-roughness_regrasp_left-10002-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-roughness_regrasp_left-10002-2.mp4",
          "poster": "media/trios/openvitac-roughness_regrasp_left-10002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Surface sorting",
      "id": "openvitac-roughness_classify_smooth-10017",
      "seed": 10017,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-roughness_classify_smooth-10017-0.mp4",
          "poster": "media/trios/openvitac-roughness_classify_smooth-10017-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-roughness_classify_smooth-10017-1.mp4",
          "poster": "media/trios/openvitac-roughness_classify_smooth-10017-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-roughness_classify_smooth-10017-2.mp4",
          "poster": "media/trios/openvitac-roughness_classify_smooth-10017-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "USB transfer",
      "id": "openvitac-insert_usb-10029",
      "seed": 10029,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_usb-10029-0.mp4",
          "poster": "media/trios/openvitac-insert_usb-10029-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_usb-10029-1.mp4",
          "poster": "media/trios/openvitac-insert_usb-10029-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_usb-10029-2.mp4",
          "poster": "media/trios/openvitac-insert_usb-10029-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Cube alignment",
      "id": "openvitac-insert_block_v2_cube_layout_132-10006",
      "seed": 10006,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_132-10006-0.mp4?v=dce171c918",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_132-10006-0.webp?v=13c40bee3a",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_132-10006-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_132-10006-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_cube_layout_132-10006-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_cube_layout_132-10006-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Empty can selection",
      "id": "openvitac-can_empty_select_fanta-10005",
      "seed": 10005,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-can_empty_select_fanta-10005-0.mp4",
          "poster": "media/trios/openvitac-can_empty_select_fanta-10005-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-can_empty_select_fanta-10005-1.mp4",
          "poster": "media/trios/openvitac-can_empty_select_fanta-10005-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-can_empty_select_fanta-10005-2.mp4",
          "poster": "media/trios/openvitac-can_empty_select_fanta-10005-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Meshing two gears",
      "id": "openvitac-turn_gear_pair-10026",
      "seed": 10026,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-turn_gear_pair-10026-0.mp4?v=259a434e2e",
          "poster": "media/trios/openvitac-turn_gear_pair-10026-0.webp?v=7274261d0f",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-turn_gear_pair-10026-1.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10026-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-turn_gear_pair-10026-2.mp4",
          "poster": "media/trios/openvitac-turn_gear_pair-10026-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Hexagonal slot",
      "id": "openvitac-insert_block_v2_hexagon_layout_132-10005",
      "seed": 10005,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_132-10005-0.mp4?v=5f092adb97",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_132-10005-0.webp?v=f89d49c16a",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_132-10005-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_132-10005-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_hexagon_layout_132-10005-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_hexagon_layout_132-10005-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Weight sorting",
      "id": "openvitac-weight_classify_heavy-10006",
      "seed": 10006,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-weight_classify_heavy-10006-0.mp4",
          "poster": "media/trios/openvitac-weight_classify_heavy-10006-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-weight_classify_heavy-10006-1.mp4",
          "poster": "media/trios/openvitac-weight_classify_heavy-10006-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-weight_classify_heavy-10006-2.mp4",
          "poster": "media/trios/openvitac-weight_classify_heavy-10006-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Fragile chip transfer",
      "id": "openvitac-grasp_fragile_chip-10001",
      "seed": 10001,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-grasp_fragile_chip-10001-0.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10001-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-grasp_fragile_chip-10001-1.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10001-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-grasp_fragile_chip-10001-2.mp4",
          "poster": "media/trios/openvitac-grasp_fragile_chip-10001-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Half cylinder insertion",
      "id": "openvitac-insert_block_v2_half_cylinder_layout_132-10001",
      "seed": 10001,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10001-0.mp4?v=778868ecf3",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10001-0.webp?v=c2e273d3c6",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10001-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10001-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10001-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v2_half_cylinder_layout_132-10001-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Cube insertion",
      "id": "openvitac-insert_block_v1_cube_layout_132-10038",
      "seed": 10038,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_132-10038-0.mp4?v=7901e08d6a",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_132-10038-0.webp?v=24ad3cc3eb",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_132-10038-1.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_132-10038-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-insert_block_v1_cube_layout_132-10038-2.mp4",
          "poster": "media/trios/openvitac-insert_block_v1_cube_layout_132-10038-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "OpenViTac",
      "title": "Drawer opening",
      "id": "openvitac-pull_drawer-10018",
      "seed": 10018,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/openvitac-pull_drawer-10018-0.mp4?v=be0ca75148",
          "poster": "media/trios/openvitac-pull_drawer-10018-0.webp?v=15941df57e",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/openvitac-pull_drawer-10018-1.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10018-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/openvitac-pull_drawer-10018-2.mp4",
          "poster": "media/trios/openvitac-pull_drawer-10018-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Inclined tube insertion",
      "id": "univtac-insert_tube-1000037",
      "seed": 1000037,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_tube-1000037-0.mp4",
          "poster": "media/trios/univtac-insert_tube-1000037-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_tube-1000037-1.mp4",
          "poster": "media/trios/univtac-insert_tube-1000037-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_tube-1000037-2.mp4",
          "poster": "media/trios/univtac-insert_tube-1000037-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Can righting",
      "id": "univtac-lift_can-1000068",
      "seed": 1000068,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-lift_can-1000068-0.mp4",
          "poster": "media/trios/univtac-lift_can-1000068-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-lift_can-1000068-1.mp4",
          "poster": "media/trios/univtac-lift_can-1000068-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-lift_can-1000068-2.mp4",
          "poster": "media/trios/univtac-lift_can-1000068-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Key extraction",
      "id": "univtac-pull_out_key-1000050",
      "seed": 1000050,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-pull_out_key-1000050-0.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000050-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-pull_out_key-1000050-1.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000050-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-pull_out_key-1000050-2.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000050-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Straight tube insertion",
      "id": "univtac-insert_hole-1000068",
      "seed": 1000068,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_hole-1000068-0.mp4",
          "poster": "media/trios/univtac-insert_hole-1000068-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_hole-1000068-1.mp4",
          "poster": "media/trios/univtac-insert_hole-1000068-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_hole-1000068-2.mp4",
          "poster": "media/trios/univtac-insert_hole-1000068-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Bottle shelving",
      "id": "univtac-put_bottle_in_shelf-1000001",
      "seed": 1000001,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000001-0.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000001-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000001-1.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000001-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000001-2.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000001-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Bottle righting",
      "id": "univtac-lift_bottle-1000010",
      "seed": 1000010,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-lift_bottle-1000010-0.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000010-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-lift_bottle-1000010-1.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000010-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-lift_bottle-1000010-2.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000010-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Prism sorting",
      "id": "univtac-grasp_classify-1000008",
      "seed": 1000008,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-grasp_classify-1000008-0.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000008-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-grasp_classify-1000008-1.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000008-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-grasp_classify-1000008-2.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000008-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Inclined tube insertion",
      "id": "univtac-insert_tube-1000085",
      "seed": 1000085,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_tube-1000085-0.mp4",
          "poster": "media/trios/univtac-insert_tube-1000085-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_tube-1000085-1.mp4",
          "poster": "media/trios/univtac-insert_tube-1000085-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_tube-1000085-2.mp4",
          "poster": "media/trios/univtac-insert_tube-1000085-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "HDMI insertion",
      "id": "univtac-insert_hdmi-1000004",
      "seed": 1000004,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_hdmi-1000004-0.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_hdmi-1000004-1.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_hdmi-1000004-2.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Can righting",
      "id": "univtac-lift_can-1000089",
      "seed": 1000089,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-lift_can-1000089-0.mp4",
          "poster": "media/trios/univtac-lift_can-1000089-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-lift_can-1000089-1.mp4",
          "poster": "media/trios/univtac-lift_can-1000089-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-lift_can-1000089-2.mp4",
          "poster": "media/trios/univtac-lift_can-1000089-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Key extraction",
      "id": "univtac-pull_out_key-1000004",
      "seed": 1000004,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-pull_out_key-1000004-0.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-pull_out_key-1000004-1.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-pull_out_key-1000004-2.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Straight tube insertion",
      "id": "univtac-insert_hole-1000085",
      "seed": 1000085,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_hole-1000085-0.mp4",
          "poster": "media/trios/univtac-insert_hole-1000085-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_hole-1000085-1.mp4",
          "poster": "media/trios/univtac-insert_hole-1000085-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_hole-1000085-2.mp4",
          "poster": "media/trios/univtac-insert_hole-1000085-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Bottle shelving",
      "id": "univtac-put_bottle_in_shelf-1000002",
      "seed": 1000002,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000002-0.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000002-1.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000002-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000002-2.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Bottle righting",
      "id": "univtac-lift_bottle-1000075",
      "seed": 1000075,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-lift_bottle-1000075-0.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000075-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-lift_bottle-1000075-1.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000075-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-lift_bottle-1000075-2.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000075-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Prism sorting",
      "id": "univtac-grasp_classify-1000003",
      "seed": 1000003,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-grasp_classify-1000003-0.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000003-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-grasp_classify-1000003-1.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000003-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-grasp_classify-1000003-2.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000003-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Inclined tube insertion",
      "id": "univtac-insert_tube-1000013",
      "seed": 1000013,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_tube-1000013-0.mp4",
          "poster": "media/trios/univtac-insert_tube-1000013-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_tube-1000013-1.mp4",
          "poster": "media/trios/univtac-insert_tube-1000013-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_tube-1000013-2.mp4",
          "poster": "media/trios/univtac-insert_tube-1000013-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "HDMI insertion",
      "id": "univtac-insert_hdmi-1000008",
      "seed": 1000008,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_hdmi-1000008-0.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000008-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_hdmi-1000008-1.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000008-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_hdmi-1000008-2.mp4",
          "poster": "media/trios/univtac-insert_hdmi-1000008-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Can righting",
      "id": "univtac-lift_can-1000005",
      "seed": 1000005,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-lift_can-1000005-0.mp4",
          "poster": "media/trios/univtac-lift_can-1000005-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-lift_can-1000005-1.mp4",
          "poster": "media/trios/univtac-lift_can-1000005-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-lift_can-1000005-2.mp4",
          "poster": "media/trios/univtac-lift_can-1000005-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Key extraction",
      "id": "univtac-pull_out_key-1000002",
      "seed": 1000002,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-pull_out_key-1000002-0.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-pull_out_key-1000002-1.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000002-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-pull_out_key-1000002-2.mp4",
          "poster": "media/trios/univtac-pull_out_key-1000002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Straight tube insertion",
      "id": "univtac-insert_hole-1000004",
      "seed": 1000004,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-insert_hole-1000004-0.mp4",
          "poster": "media/trios/univtac-insert_hole-1000004-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-insert_hole-1000004-1.mp4",
          "poster": "media/trios/univtac-insert_hole-1000004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-insert_hole-1000004-2.mp4",
          "poster": "media/trios/univtac-insert_hole-1000004-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Bottle shelving",
      "id": "univtac-put_bottle_in_shelf-1000004",
      "seed": 1000004,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000004-0.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000004-1.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-put_bottle_in_shelf-1000004-2.mp4",
          "poster": "media/trios/univtac-put_bottle_in_shelf-1000004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Bottle righting",
      "id": "univtac-lift_bottle-1000089",
      "seed": 1000089,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-lift_bottle-1000089-0.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000089-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-lift_bottle-1000089-1.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000089-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-lift_bottle-1000089-2.mp4",
          "poster": "media/trios/univtac-lift_bottle-1000089-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "UniVTAC",
      "title": "Prism sorting",
      "id": "univtac-grasp_classify-1000068",
      "seed": 1000068,
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/univtac-grasp_classify-1000068-0.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000068-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/univtac-grasp_classify-1000068-1.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000068-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/univtac-grasp_classify-1000068-2.mp4",
          "poster": "media/trios/univtac-grasp_classify-1000068-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving HDMI port",
      "id": "tacmind-dynamic7-10019",
      "seed": 10019,
      "task": "dynamic7",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic7-10019-0.mp4",
          "poster": "media/trios/tacmind-dynamic7-10019-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic7-10019-1.mp4",
          "poster": "media/trios/tacmind-dynamic7-10019-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic7-10019-2.mp4",
          "poster": "media/trios/tacmind-dynamic7-10019-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving gear mount",
      "id": "tacmind-dynamic9-10019",
      "seed": 10019,
      "task": "dynamic9",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic9-10019-0.mp4",
          "poster": "media/trios/tacmind-dynamic9-10019-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic9-10019-1.mp4",
          "poster": "media/trios/tacmind-dynamic9-10019-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic9-10019-2.mp4",
          "poster": "media/trios/tacmind-dynamic9-10019-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving USB port",
      "id": "tacmind-dynamic2-10004",
      "seed": 10004,
      "task": "dynamic2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic2-10004-0.mp4",
          "poster": "media/trios/tacmind-dynamic2-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic2-10004-1.mp4",
          "poster": "media/trios/tacmind-dynamic2-10004-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic2-10004-2.mp4",
          "poster": "media/trios/tacmind-dynamic2-10004-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Peg reorientation",
      "id": "tacmind-recog8-10012",
      "seed": 10012,
      "task": "recog8",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog8-10012-0.mp4",
          "poster": "media/trios/tacmind-recog8-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog8-10012-1.mp4",
          "poster": "media/trios/tacmind-recog8-10012-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog8-10012-2.mp4",
          "poster": "media/trios/tacmind-recog8-10012-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Gear placement",
      "id": "tacmind-precision3-10001",
      "seed": 10001,
      "task": "precision3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision3-10001-0.mp4",
          "poster": "media/trios/tacmind-precision3-10001-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision3-10001-1.mp4",
          "poster": "media/trios/tacmind-precision3-10001-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision3-10001-2.mp4",
          "poster": "media/trios/tacmind-precision3-10001-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving tube holder",
      "id": "tacmind-dynamic3-10015",
      "seed": 10015,
      "task": "dynamic3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic3-10015-0.mp4",
          "poster": "media/trios/tacmind-dynamic3-10015-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic3-10015-1.mp4",
          "poster": "media/trios/tacmind-dynamic3-10015-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic3-10015-2.mp4",
          "poster": "media/trios/tacmind-dynamic3-10015-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Key insertion",
      "id": "tacmind-precision1-10013",
      "seed": 10013,
      "task": "precision1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision1-10013-0.mp4",
          "poster": "media/trios/tacmind-precision1-10013-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision1-10013-1.mp4",
          "poster": "media/trios/tacmind-precision1-10013-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision1-10013-2.mp4",
          "poster": "media/trios/tacmind-precision1-10013-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Key from a conveyor",
      "id": "tacmind-dynamic6-10016",
      "seed": 10016,
      "task": "dynamic6",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic6-10016-0.mp4",
          "poster": "media/trios/tacmind-dynamic6-10016-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic6-10016-1.mp4",
          "poster": "media/trios/tacmind-dynamic6-10016-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic6-10016-2.mp4",
          "poster": "media/trios/tacmind-dynamic6-10016-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Gear from a conveyor",
      "id": "tacmind-dynamic10-10011",
      "seed": 10011,
      "task": "dynamic10",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic10-10011-0.mp4",
          "poster": "media/trios/tacmind-dynamic10-10011-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic10-10011-1.mp4",
          "poster": "media/trios/tacmind-dynamic10-10011-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic10-10011-2.mp4",
          "poster": "media/trios/tacmind-dynamic10-10011-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Three-pin plug",
      "id": "tacmind-precision4-10001",
      "seed": 10001,
      "task": "precision4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision4-10001-0.mp4",
          "poster": "media/trios/tacmind-precision4-10001-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision4-10001-1.mp4",
          "poster": "media/trios/tacmind-precision4-10001-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision4-10001-2.mp4",
          "poster": "media/trios/tacmind-precision4-10001-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving power socket",
      "id": "tacmind-dynamic0-10015",
      "seed": 10015,
      "task": "dynamic0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic0-10015-0.mp4",
          "poster": "media/trios/tacmind-dynamic0-10015-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic0-10015-1.mp4",
          "poster": "media/trios/tacmind-dynamic0-10015-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic0-10015-2.mp4",
          "poster": "media/trios/tacmind-dynamic0-10015-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Golf ball pickup",
      "id": "tacmind-recog10-10002",
      "seed": 10002,
      "task": "recog10",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog10-10002-0.mp4",
          "poster": "media/trios/tacmind-recog10-10002-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog10-10002-1.mp4",
          "poster": "media/trios/tacmind-recog10-10002-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog10-10002-2.mp4",
          "poster": "media/trios/tacmind-recog10-10002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "HDMI from a conveyor",
      "id": "tacmind-dynamic8-10010",
      "seed": 10010,
      "task": "dynamic8",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic8-10010-0.mp4",
          "poster": "media/trios/tacmind-dynamic8-10010-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic8-10010-1.mp4",
          "poster": "media/trios/tacmind-dynamic8-10010-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic8-10010-2.mp4",
          "poster": "media/trios/tacmind-dynamic8-10010-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Connector alignment",
      "id": "tacmind-precision2-10018",
      "seed": 10018,
      "task": "precision2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision2-10018-0.mp4",
          "poster": "media/trios/tacmind-precision2-10018-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision2-10018-1.mp4",
          "poster": "media/trios/tacmind-precision2-10018-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision2-10018-2.mp4",
          "poster": "media/trios/tacmind-precision2-10018-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Thread counting",
      "id": "tacmind-recog5-10012",
      "seed": 10012,
      "task": "recog5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog5-10012-0.mp4",
          "poster": "media/trios/tacmind-recog5-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog5-10012-1.mp4",
          "poster": "media/trios/tacmind-recog5-10012-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog5-10012-2.mp4",
          "poster": "media/trios/tacmind-recog5-10012-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Tube from a conveyor",
      "id": "tacmind-dynamic4-10006",
      "seed": 10006,
      "task": "dynamic4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic4-10006-0.mp4",
          "poster": "media/trios/tacmind-dynamic4-10006-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic4-10006-1.mp4",
          "poster": "media/trios/tacmind-dynamic4-10006-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic4-10006-2.mp4",
          "poster": "media/trios/tacmind-dynamic4-10006-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Hidden object retrieval",
      "id": "tacmind-recog9-10012",
      "seed": 10012,
      "task": "recog9",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog9-10012-0.mp4",
          "poster": "media/trios/tacmind-recog9-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog9-10012-1.mp4",
          "poster": "media/trios/tacmind-recog9-10012-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog9-10012-2.mp4",
          "poster": "media/trios/tacmind-recog9-10012-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Hidden golf ball",
      "id": "tacmind-recog1-10012",
      "seed": 10012,
      "task": "recog1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog1-10012-0.mp4",
          "poster": "media/trios/tacmind-recog1-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog1-10012-1.mp4",
          "poster": "media/trios/tacmind-recog1-10012-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog1-10012-2.mp4",
          "poster": "media/trios/tacmind-recog1-10012-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Ribbed cap selection",
      "id": "tacmind-recog7-10005",
      "seed": 10005,
      "task": "recog7",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog7-10005-0.mp4",
          "poster": "media/trios/tacmind-recog7-10005-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog7-10005-1.mp4",
          "poster": "media/trios/tacmind-recog7-10005-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog7-10005-2.mp4",
          "poster": "media/trios/tacmind-recog7-10005-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Golf ball selection",
      "id": "tacmind-recog4-10014",
      "seed": 10014,
      "task": "recog4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog4-10014-0.mp4",
          "poster": "media/trios/tacmind-recog4-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog4-10014-1.mp4",
          "poster": "media/trios/tacmind-recog4-10014-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog4-10014-2.mp4",
          "poster": "media/trios/tacmind-recog4-10014-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Nut sizing",
      "id": "tacmind-recog0-10003",
      "seed": 10003,
      "task": "recog0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog0-10003-0.mp4",
          "poster": "media/trios/tacmind-recog0-10003-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog0-10003-1.mp4",
          "poster": "media/trios/tacmind-recog0-10003-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog0-10003-2.mp4",
          "poster": "media/trios/tacmind-recog0-10003-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Sawtooth token",
      "id": "tacmind-recog2-10012",
      "seed": 10012,
      "task": "recog2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog2-10012-0.mp4",
          "poster": "media/trios/tacmind-recog2-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog2-10012-1.mp4",
          "poster": "media/trios/tacmind-recog2-10012-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog2-10012-2.mp4",
          "poster": "media/trios/tacmind-recog2-10012-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Wavy token",
      "id": "tacmind-recog6-10011",
      "seed": 10011,
      "task": "recog6",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog6-10011-0.mp4",
          "poster": "media/trios/tacmind-recog6-10011-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog6-10011-1.mp4",
          "poster": "media/trios/tacmind-recog6-10011-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog6-10011-2.mp4",
          "poster": "media/trios/tacmind-recog6-10011-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Hidden ribbed cap",
      "id": "tacmind-recog3-10010",
      "seed": 10010,
      "task": "recog3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog3-10010-0.mp4",
          "poster": "media/trios/tacmind-recog3-10010-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog3-10010-1.mp4",
          "poster": "media/trios/tacmind-recog3-10010-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog3-10010-2.mp4",
          "poster": "media/trios/tacmind-recog3-10010-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving bulb socket",
      "id": "tacmind-dynamic1-10002",
      "seed": 10002,
      "task": "dynamic1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic1-10002-0.mp4",
          "poster": "media/trios/tacmind-dynamic1-10002-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic1-10002-1.mp4",
          "poster": "media/trios/tacmind-dynamic1-10002-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic1-10002-2.mp4",
          "poster": "media/trios/tacmind-dynamic1-10002-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Bulb insertion",
      "id": "tacmind-precision5-10001",
      "seed": 10001,
      "task": "precision5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision5-10001-0.mp4",
          "poster": "media/trios/tacmind-precision5-10001-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision5-10001-1.mp4",
          "poster": "media/trios/tacmind-precision5-10001-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision5-10001-2.mp4",
          "poster": "media/trios/tacmind-precision5-10001-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Rubber tube holder",
      "id": "tacmind-precision0-10012",
      "seed": 10012,
      "task": "precision0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision0-10012-0.mp4",
          "poster": "media/trios/tacmind-precision0-10012-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision0-10012-1.mp4",
          "poster": "media/trios/tacmind-precision0-10012-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision0-10012-2.mp4",
          "poster": "media/trios/tacmind-precision0-10012-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving keyhole",
      "id": "tacmind-dynamic5-10017",
      "seed": 10017,
      "task": "dynamic5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic5-10017-0.mp4",
          "poster": "media/trios/tacmind-dynamic5-10017-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic5-10017-1.mp4",
          "poster": "media/trios/tacmind-dynamic5-10017-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic5-10017-2.mp4",
          "poster": "media/trios/tacmind-dynamic5-10017-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving HDMI port",
      "id": "tacmind-dynamic7-10012",
      "seed": 10012,
      "task": "dynamic7",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic7-10012-0.mp4",
          "poster": "media/trios/tacmind-dynamic7-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic7-10012-1.mp4",
          "poster": "media/trios/tacmind-dynamic7-10012-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic7-10012-2.mp4",
          "poster": "media/trios/tacmind-dynamic7-10012-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving gear mount",
      "id": "tacmind-dynamic9-10018",
      "seed": 10018,
      "task": "dynamic9",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic9-10018-0.mp4",
          "poster": "media/trios/tacmind-dynamic9-10018-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic9-10018-1.mp4",
          "poster": "media/trios/tacmind-dynamic9-10018-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic9-10018-2.mp4",
          "poster": "media/trios/tacmind-dynamic9-10018-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving USB port",
      "id": "tacmind-dynamic2-10001",
      "seed": 10001,
      "task": "dynamic2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic2-10001-0.mp4",
          "poster": "media/trios/tacmind-dynamic2-10001-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic2-10001-1.mp4",
          "poster": "media/trios/tacmind-dynamic2-10001-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic2-10001-2.mp4",
          "poster": "media/trios/tacmind-dynamic2-10001-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Peg reorientation",
      "id": "tacmind-recog8-10010",
      "seed": 10010,
      "task": "recog8",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog8-10010-0.mp4",
          "poster": "media/trios/tacmind-recog8-10010-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog8-10010-1.mp4",
          "poster": "media/trios/tacmind-recog8-10010-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog8-10010-2.mp4",
          "poster": "media/trios/tacmind-recog8-10010-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Gear placement",
      "id": "tacmind-precision3-10016",
      "seed": 10016,
      "task": "precision3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision3-10016-0.mp4",
          "poster": "media/trios/tacmind-precision3-10016-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision3-10016-1.mp4",
          "poster": "media/trios/tacmind-precision3-10016-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision3-10016-2.mp4",
          "poster": "media/trios/tacmind-precision3-10016-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving tube holder",
      "id": "tacmind-dynamic3-10019",
      "seed": 10019,
      "task": "dynamic3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic3-10019-0.mp4",
          "poster": "media/trios/tacmind-dynamic3-10019-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic3-10019-1.mp4",
          "poster": "media/trios/tacmind-dynamic3-10019-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic3-10019-2.mp4",
          "poster": "media/trios/tacmind-dynamic3-10019-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Key insertion",
      "id": "tacmind-precision1-10019",
      "seed": 10019,
      "task": "precision1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision1-10019-0.mp4",
          "poster": "media/trios/tacmind-precision1-10019-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision1-10019-1.mp4",
          "poster": "media/trios/tacmind-precision1-10019-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision1-10019-2.mp4",
          "poster": "media/trios/tacmind-precision1-10019-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Key from a conveyor",
      "id": "tacmind-dynamic6-10011",
      "seed": 10011,
      "task": "dynamic6",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic6-10011-0.mp4",
          "poster": "media/trios/tacmind-dynamic6-10011-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic6-10011-1.mp4",
          "poster": "media/trios/tacmind-dynamic6-10011-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic6-10011-2.mp4",
          "poster": "media/trios/tacmind-dynamic6-10011-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Gear from a conveyor",
      "id": "tacmind-dynamic10-10013",
      "seed": 10013,
      "task": "dynamic10",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic10-10013-0.mp4",
          "poster": "media/trios/tacmind-dynamic10-10013-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic10-10013-1.mp4",
          "poster": "media/trios/tacmind-dynamic10-10013-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic10-10013-2.mp4",
          "poster": "media/trios/tacmind-dynamic10-10013-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Three-pin plug",
      "id": "tacmind-precision4-10012",
      "seed": 10012,
      "task": "precision4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision4-10012-0.mp4",
          "poster": "media/trios/tacmind-precision4-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision4-10012-1.mp4",
          "poster": "media/trios/tacmind-precision4-10012-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision4-10012-2.mp4",
          "poster": "media/trios/tacmind-precision4-10012-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving power socket",
      "id": "tacmind-dynamic0-10004",
      "seed": 10004,
      "task": "dynamic0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic0-10004-0.mp4",
          "poster": "media/trios/tacmind-dynamic0-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic0-10004-1.mp4",
          "poster": "media/trios/tacmind-dynamic0-10004-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic0-10004-2.mp4",
          "poster": "media/trios/tacmind-dynamic0-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Golf ball pickup",
      "id": "tacmind-recog10-10005",
      "seed": 10005,
      "task": "recog10",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog10-10005-0.mp4",
          "poster": "media/trios/tacmind-recog10-10005-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog10-10005-1.mp4",
          "poster": "media/trios/tacmind-recog10-10005-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog10-10005-2.mp4",
          "poster": "media/trios/tacmind-recog10-10005-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "HDMI from a conveyor",
      "id": "tacmind-dynamic8-10004",
      "seed": 10004,
      "task": "dynamic8",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic8-10004-0.mp4",
          "poster": "media/trios/tacmind-dynamic8-10004-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic8-10004-1.mp4",
          "poster": "media/trios/tacmind-dynamic8-10004-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic8-10004-2.mp4",
          "poster": "media/trios/tacmind-dynamic8-10004-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Connector alignment",
      "id": "tacmind-precision2-10007",
      "seed": 10007,
      "task": "precision2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision2-10007-0.mp4",
          "poster": "media/trios/tacmind-precision2-10007-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision2-10007-1.mp4",
          "poster": "media/trios/tacmind-precision2-10007-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision2-10007-2.mp4",
          "poster": "media/trios/tacmind-precision2-10007-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Thread counting",
      "id": "tacmind-recog5-10011",
      "seed": 10011,
      "task": "recog5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog5-10011-0.mp4",
          "poster": "media/trios/tacmind-recog5-10011-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog5-10011-1.mp4",
          "poster": "media/trios/tacmind-recog5-10011-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog5-10011-2.mp4",
          "poster": "media/trios/tacmind-recog5-10011-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Tube from a conveyor",
      "id": "tacmind-dynamic4-10001",
      "seed": 10001,
      "task": "dynamic4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic4-10001-0.mp4",
          "poster": "media/trios/tacmind-dynamic4-10001-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic4-10001-1.mp4",
          "poster": "media/trios/tacmind-dynamic4-10001-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic4-10001-2.mp4",
          "poster": "media/trios/tacmind-dynamic4-10001-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Hidden object retrieval",
      "id": "tacmind-recog9-10005",
      "seed": 10005,
      "task": "recog9",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog9-10005-0.mp4",
          "poster": "media/trios/tacmind-recog9-10005-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog9-10005-1.mp4",
          "poster": "media/trios/tacmind-recog9-10005-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog9-10005-2.mp4",
          "poster": "media/trios/tacmind-recog9-10005-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Hidden golf ball",
      "id": "tacmind-recog1-10004",
      "seed": 10004,
      "task": "recog1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog1-10004-0.mp4",
          "poster": "media/trios/tacmind-recog1-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog1-10004-1.mp4",
          "poster": "media/trios/tacmind-recog1-10004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog1-10004-2.mp4",
          "poster": "media/trios/tacmind-recog1-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Ribbed cap selection",
      "id": "tacmind-recog7-10011",
      "seed": 10011,
      "task": "recog7",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog7-10011-0.mp4",
          "poster": "media/trios/tacmind-recog7-10011-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog7-10011-1.mp4",
          "poster": "media/trios/tacmind-recog7-10011-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog7-10011-2.mp4",
          "poster": "media/trios/tacmind-recog7-10011-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Golf ball selection",
      "id": "tacmind-recog4-10004",
      "seed": 10004,
      "task": "recog4",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog4-10004-0.mp4",
          "poster": "media/trios/tacmind-recog4-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog4-10004-1.mp4",
          "poster": "media/trios/tacmind-recog4-10004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog4-10004-2.mp4",
          "poster": "media/trios/tacmind-recog4-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Nut sizing",
      "id": "tacmind-recog0-10014",
      "seed": 10014,
      "task": "recog0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog0-10014-0.mp4",
          "poster": "media/trios/tacmind-recog0-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog0-10014-1.mp4",
          "poster": "media/trios/tacmind-recog0-10014-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog0-10014-2.mp4",
          "poster": "media/trios/tacmind-recog0-10014-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Sawtooth token",
      "id": "tacmind-recog2-10014",
      "seed": 10014,
      "task": "recog2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog2-10014-0.mp4",
          "poster": "media/trios/tacmind-recog2-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog2-10014-1.mp4",
          "poster": "media/trios/tacmind-recog2-10014-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog2-10014-2.mp4",
          "poster": "media/trios/tacmind-recog2-10014-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Wavy token",
      "id": "tacmind-recog6-10004",
      "seed": 10004,
      "task": "recog6",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog6-10004-0.mp4",
          "poster": "media/trios/tacmind-recog6-10004-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog6-10004-1.mp4",
          "poster": "media/trios/tacmind-recog6-10004-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog6-10004-2.mp4",
          "poster": "media/trios/tacmind-recog6-10004-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Hidden ribbed cap",
      "id": "tacmind-recog3-10012",
      "seed": 10012,
      "task": "recog3",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-recog3-10012-0.mp4",
          "poster": "media/trios/tacmind-recog3-10012-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-recog3-10012-1.mp4",
          "poster": "media/trios/tacmind-recog3-10012-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-recog3-10012-2.mp4",
          "poster": "media/trios/tacmind-recog3-10012-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving bulb socket",
      "id": "tacmind-dynamic1-10001",
      "seed": 10001,
      "task": "dynamic1",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic1-10001-0.mp4",
          "poster": "media/trios/tacmind-dynamic1-10001-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic1-10001-1.mp4",
          "poster": "media/trios/tacmind-dynamic1-10001-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic1-10001-2.mp4",
          "poster": "media/trios/tacmind-dynamic1-10001-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Bulb insertion",
      "id": "tacmind-precision5-10003",
      "seed": 10003,
      "task": "precision5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision5-10003-0.mp4",
          "poster": "media/trios/tacmind-precision5-10003-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision5-10003-1.mp4",
          "poster": "media/trios/tacmind-precision5-10003-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision5-10003-2.mp4",
          "poster": "media/trios/tacmind-precision5-10003-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Rubber tube holder",
      "id": "tacmind-precision0-10001",
      "seed": 10001,
      "task": "precision0",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-precision0-10001-0.mp4",
          "poster": "media/trios/tacmind-precision0-10001-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-precision0-10001-1.mp4",
          "poster": "media/trios/tacmind-precision0-10001-1.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-precision0-10001-2.mp4",
          "poster": "media/trios/tacmind-precision0-10001-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving keyhole",
      "id": "tacmind-dynamic5-10014",
      "seed": 10014,
      "task": "dynamic5",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic5-10014-0.mp4",
          "poster": "media/trios/tacmind-dynamic5-10014-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic5-10014-1.mp4",
          "poster": "media/trios/tacmind-dynamic5-10014-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic5-10014-2.mp4",
          "poster": "media/trios/tacmind-dynamic5-10014-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving HDMI port",
      "id": "tacmind-dynamic7-10001",
      "seed": 10001,
      "task": "dynamic7",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic7-10001-0.mp4",
          "poster": "media/trios/tacmind-dynamic7-10001-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic7-10001-1.mp4",
          "poster": "media/trios/tacmind-dynamic7-10001-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic7-10001-2.mp4",
          "poster": "media/trios/tacmind-dynamic7-10001-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving gear mount",
      "id": "tacmind-dynamic9-10014",
      "seed": 10014,
      "task": "dynamic9",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic9-10014-0.mp4",
          "poster": "media/trios/tacmind-dynamic9-10014-0.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic9-10014-1.mp4",
          "poster": "media/trios/tacmind-dynamic9-10014-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic9-10014-2.mp4",
          "poster": "media/trios/tacmind-dynamic9-10014-2.webp",
          "duration": 8,
          "outcome": "Failure"
        }
      ]
    },
    {
      "benchmark": "TacMind",
      "title": "Moving USB port",
      "id": "tacmind-dynamic2-10002",
      "seed": 10002,
      "task": "dynamic2",
      "pairing": "same",
      "baseline": "TacTalent + GPT-GEAR",
      "tracks": [
        {
          "name": "TouchICL",
          "src": "media/trios/tacmind-dynamic2-10002-0.mp4",
          "poster": "media/trios/tacmind-dynamic2-10002-0.webp",
          "duration": 8,
          "outcome": "Failure"
        },
        {
          "name": "TacTalent",
          "src": "media/trios/tacmind-dynamic2-10002-1.mp4",
          "poster": "media/trios/tacmind-dynamic2-10002-1.webp",
          "duration": 8,
          "outcome": "Success"
        },
        {
          "name": "GPT-GEAR",
          "src": "media/trios/tacmind-dynamic2-10002-2.mp4",
          "poster": "media/trios/tacmind-dynamic2-10002-2.webp",
          "duration": 8,
          "outcome": "Success"
        }
      ]
    }
  ]
};
