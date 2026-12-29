import type { GeneratedModel } from "../../src/normalized.js"

export const models = [
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-fable-5",
      "digest": "fbc9e41d39f6fbde0071867d54da971f9a175b3ea1b717695dd794d88e41c768"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-fable-5"
    },
    "apiID": "claude-fable-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Fable 5",
      "description": "Claude model for creative writing, analysis, and controlled agent workflows",
      "family": "claude-fable",
      "releaseDate": "2026-06-07",
      "lastUpdated": "2026-06-09",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 10,
        "output": 50,
        "cache_read": 1,
        "cache_write": 12.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-fable-5-1",
      "digest": "8ec26469987a41176c54a717db6a217472544364e2819bf703ed7af016df1e0c"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-fable-5-1"
    },
    "apiID": "claude-fable-5-1",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Fable 5.1",
      "description": "Claude model for demanding reasoning and long-horizon agentic work",
      "family": "claude-fable",
      "releaseDate": "2026-09-01",
      "lastUpdated": "2026-09-01",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 10,
        "output": 50,
        "cache_read": 0.25,
        "cache_write": 12.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-fable-5-2",
      "digest": "ecad2a991574a32f3262af9761b836d05fae48eadaecc4f4d8ceff1fb39f70bb"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-fable-5-2"
    },
    "apiID": "claude-fable-5-2",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Fable 5.2",
      "description": "Claude model for demanding reasoning and long-horizon agentic work",
      "family": "claude-fable",
      "releaseDate": "2026-11-09",
      "lastUpdated": "2026-11-09",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 8,
        "output": 40,
        "cache_read": 0.2,
        "cache_write": 10
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 16,
            "output": 80,
            "cache_read": 0.4,
            "cache_write": 20
          },
          "provider": {
            "body": {
              "speed": "fast"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-haiku-4-5",
      "digest": "963230d1ff39acceb9d457a59c368a354b713ac74612383c1b4785a56cb161f1"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-haiku-4-5"
    },
    "apiID": "claude-haiku-4-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Haiku 4.5 (latest)",
      "description": "Fast Claude lane for lightweight agents, office tasks, and responsive chat",
      "family": "claude-haiku",
      "releaseDate": "2025-10-15",
      "lastUpdated": "2025-10-15",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 200000,
        "output": 64000
      },
      "cost": {
        "input": 1,
        "output": 5,
        "cache_read": 0.1,
        "cache_write": 1.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-haiku-4-5-20251001",
      "digest": "22cac39ed54260cc038feb02ab2f912e0258a43a73b7f2efb7f29948d09bb1c7"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-haiku-4-5-20251001"
    },
    "apiID": "claude-haiku-4-5-20251001",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Haiku 4.5",
      "description": "Fast Claude model for responsive assistance, classification, and lightweight agents",
      "family": "claude-haiku",
      "releaseDate": "2025-10-15",
      "lastUpdated": "2025-10-15",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 200000,
        "output": 64000
      },
      "cost": {
        "input": 1,
        "output": 5,
        "cache_read": 0.1,
        "cache_write": 1.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-haiku-5-5",
      "digest": "6dadbb8950bb9804bfc08cae28d465858cabe716e4df695902c10eb2f5bd22dd"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-haiku-5-5"
    },
    "apiID": "claude-haiku-5-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Haiku 5.5",
      "description": "Fast Claude model for responsive assistance, classification, and lightweight agents",
      "family": "claude-haiku",
      "releaseDate": "2026-10-07",
      "lastUpdated": "2026-10-07",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 0.1,
        "output": 0.5,
        "cache_read": 0.01,
        "cache_write": 0.125,
        "tiers": [
          {
            "input": 0.5,
            "output": 2.5,
            "cache_read": 0.05,
            "cache_write": 0.625,
            "tier": {
              "type": "context",
              "size": 100000
            }
          }
        ]
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-4-5",
      "digest": "bf974c7d92fa41de4968da05a8a750ba2bfe1a0b7af2260e7a7f391a8bd7bcd0"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-4-5"
    },
    "apiID": "claude-opus-4-5",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Claude Opus 4.5 (latest)",
      "description": "Flagship Claude model for deep reasoning, coding, and long-horizon agents",
      "family": "claude-opus",
      "releaseDate": "2025-11-24",
      "lastUpdated": "2025-11-24",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 200000,
        "output": 64000
      },
      "cost": {
        "input": 5,
        "output": 25,
        "cache_read": 0.5,
        "cache_write": 6.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-4-5-20251101",
      "digest": "e332053695ed49aa0b6b1da274cbb677811308c95cea08264d5dba3c85cbc8ea"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-4-5-20251101"
    },
    "apiID": "claude-opus-4-5-20251101",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Claude Opus 4.5",
      "description": "Flagship Claude model for deep reasoning, coding, and long-horizon agents",
      "family": "claude-opus",
      "releaseDate": "2025-11-24",
      "lastUpdated": "2025-11-24",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 200000,
        "output": 64000
      },
      "cost": {
        "input": 5,
        "output": 25,
        "cache_read": 0.5,
        "cache_write": 6.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-4-6",
      "digest": "ecbdcd71da824cbc95f954aacd8a08c6ec545f3a9fa23be842dd5c826abffe6b"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-4-6"
    },
    "apiID": "claude-opus-4-6",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 4.6",
      "description": "High-end Claude for difficult coding, planning, and slower expert reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-02-04",
      "lastUpdated": "2026-03-13",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 25,
        "cache_read": 0.5,
        "cache_write": 6.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "max"
          ]
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-4-7",
      "digest": "643569379f06d641dd08010e0745353b2a7869b29c04f68761309bb1fe30c3bc"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-4-7"
    },
    "apiID": "claude-opus-4-7",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 4.7",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-14",
      "lastUpdated": "2026-04-16",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 25,
        "cache_read": 0.5,
        "cache_write": 6.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-4-8",
      "digest": "e307be337721ab3f2ba1d6e28ed66378b8432cba24814ad29b7e08c1c4288f04"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-4-8"
    },
    "apiID": "claude-opus-4-8",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 4.8",
      "description": "Top Claude Opus tier for the hardest reasoning, coding, and long-horizon agents",
      "family": "claude-opus",
      "releaseDate": "2026-05-28",
      "lastUpdated": "2026-05-28",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 25,
        "cache_read": 0.5,
        "cache_write": 6.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-5",
      "digest": "d29062dcf1b380966c2e15c94d6670944b58a347f92c739687369276060cac96"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-5"
    },
    "apiID": "claude-opus-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 5",
      "description": "Strongest Claude Opus model for coding, agents, and professional work",
      "family": "claude-opus",
      "releaseDate": "2026-07-24",
      "lastUpdated": "2026-07-24",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 25,
        "cache_read": 0.5,
        "cache_write": 6.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 10,
            "output": 50,
            "cache_read": 1,
            "cache_write": 12.5
          },
          "provider": {
            "body": {
              "speed": "fast"
            },
            "headers": {
              "anthropic-beta": "fast-mode-2026-02-01"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-5-5",
      "digest": "f3a7b4b772318cd3f717018ee75c3036b553ecd387dc5f188e47becb972400a0"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-5-5"
    },
    "apiID": "claude-opus-5-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 5.5",
      "description": "Claude model for long-running agentic coding and knowledge work",
      "family": "claude-opus",
      "releaseDate": "2026-09-22",
      "lastUpdated": "2026-09-22",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 4,
        "output": 20,
        "cache_read": 0.2,
        "cache_write": 5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 8,
            "output": 40,
            "cache_read": 0.4,
            "cache_write": 10
          },
          "provider": {
            "body": {
              "speed": "fast"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-opus-5-6",
      "digest": "13b124eaf669f4d9bfe4f8be3b94988a9a898d4143b59b239c5c15d5103dac4a"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-opus-5-6"
    },
    "apiID": "claude-opus-5-6",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 5.6",
      "description": "Claude model for long-running agentic coding and knowledge work",
      "family": "claude-opus",
      "releaseDate": "2026-12-21",
      "lastUpdated": "2026-12-21",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 4,
        "output": 20,
        "cache_read": 0.2,
        "cache_write": 5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-sonnet-4-6",
      "digest": "a18f0724094e3ea5248f95fed2e68ecd57357e014e30d07fcf65b0e66865598c"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-sonnet-4-6"
    },
    "apiID": "claude-sonnet-4-6",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Sonnet 4.6",
      "description": "Claude workhorse for coding agents, careful analysis, and production cost control",
      "family": "claude-sonnet",
      "releaseDate": "2026-02-17",
      "lastUpdated": "2026-03-13",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 3,
        "output": 15,
        "cache_read": 0.3,
        "cache_write": 3.75
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "max"
          ]
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-sonnet-5",
      "digest": "e93c85ffa0f0f186ad05f8c475f4b1796578181afcb2ba80cb85767540c9ed81"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-sonnet-5"
    },
    "apiID": "claude-sonnet-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Sonnet 5",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-29",
      "lastUpdated": "2026-06-30",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.2,
        "cache_write": 2.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-sonnet-5-5",
      "digest": "4324cf19d96da061512bd4fb74f1065280cdfa4af2a11e96c3265220774bb53b"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-sonnet-5-5"
    },
    "apiID": "claude-sonnet-5-5",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Sonnet 5.5",
      "description": "Fast Claude model for everyday coding, agents, and knowledge work",
      "family": "claude-sonnet",
      "releaseDate": "2026-09-28",
      "lastUpdated": "2026-09-28",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.1,
        "cache_write": 2.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "anthropic",
      "path": "providers/anthropic/models/claude-sonnet-5-6",
      "digest": "117926753afdbd4f963252c37ae9496c4aa0310fff962becb57839c14a1b288c"
    },
    "local": {
      "provider": "anthropic",
      "id": "claude-sonnet-5-6"
    },
    "apiID": "claude-sonnet-5-6",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Sonnet 5.6",
      "description": "Fast Claude model for well-scoped coding, agent, and enterprise workloads",
      "family": "claude-sonnet",
      "releaseDate": "2026-12-21",
      "lastUpdated": "2026-12-21",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.1,
        "cache_write": 2.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ]
    }
  }
] as const satisfies ReadonlyArray<GeneratedModel>
