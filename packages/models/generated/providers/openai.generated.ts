import type { GeneratedModel } from "../../src/normalized.js"

export const models = [
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-4.1",
      "digest": "348ddbed7e07ff0b1f2aa7312d72c6af01a83a78366be45ed3723abbd3776bc6"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-4.1"
    },
    "apiID": "gpt-4.1",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-4.1",
      "description": "Long-lived GPT workhorse for coding, instruction following, and production apps",
      "family": "gpt",
      "releaseDate": "2025-04-14",
      "lastUpdated": "2025-04-14",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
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
        "context": 1047576,
        "output": 32768
      },
      "cost": {
        "input": 2,
        "output": 8,
        "cache_read": 0.5
      }
    },
    "unsupported": {
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 3.5,
            "output": 14,
            "cache_read": 0.875
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-4.1-mini",
      "digest": "78fbb877285859a8c514a93cd12e283f261edc3d06c5335aebc864a5e6fa1fda"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-4.1-mini"
    },
    "apiID": "gpt-4.1-mini",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-4.1 mini",
      "description": "Affordable GPT-4.1 lane for fast coding help and structured extraction",
      "family": "gpt-mini",
      "releaseDate": "2025-04-14",
      "lastUpdated": "2025-04-14",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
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
        "context": 1047576,
        "output": 32768
      },
      "cost": {
        "input": 0.4,
        "output": 1.6,
        "cache_read": 0.1
      }
    },
    "unsupported": {
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 0.7,
            "output": 2.8,
            "cache_read": 0.175
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-4o",
      "digest": "6046160e5655509dab7226cd27ce176df42416e3a1ad6e0ae7ef8c7daecf4461"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-4o"
    },
    "apiID": "gpt-4o",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-4o",
      "description": "Omni-era GPT for multimodal chat, practical coding, and general assistants",
      "family": "gpt",
      "releaseDate": "2024-05-13",
      "lastUpdated": "2024-08-06",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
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
        "context": 128000,
        "output": 16384
      },
      "cost": {
        "input": 2.5,
        "output": 10,
        "cache_read": 1.25
      }
    },
    "unsupported": {
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 4.25,
            "output": 17,
            "cache_read": 2.125
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-4o-2024-08-06",
      "digest": "02dde97de1125b0e2a245c86ebfd4d3d44cb88d5d8a6cf8bc68542043a7fd641"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-4o-2024-08-06"
    },
    "apiID": "gpt-4o-2024-08-06",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-4o (2024-08-06)",
      "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
      "family": "gpt",
      "releaseDate": "2024-08-06",
      "lastUpdated": "2024-08-06",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 16384
      },
      "cost": {
        "input": 2.5,
        "output": 10,
        "cache_read": 1.25
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-4o-2024-11-20",
      "digest": "2da7cce6bfb86612af07660edd1a7eb32ac24c227ac8680fac9174577fd744f1"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-4o-2024-11-20"
    },
    "apiID": "gpt-4o-2024-11-20",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-4o (2024-11-20)",
      "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
      "family": "gpt",
      "releaseDate": "2024-11-20",
      "lastUpdated": "2024-11-20",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 16384
      },
      "cost": {
        "input": 2.5,
        "output": 10,
        "cache_read": 1.25
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-4o-mini",
      "digest": "752b1988a74670aac38a4eba3c60634ad706e51d64b83579d69f5162324bdfbe"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-4o-mini"
    },
    "apiID": "gpt-4o-mini",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-4o mini",
      "description": "Small omni GPT for cheap multimodal assistance and production-scale traffic",
      "family": "gpt-mini",
      "releaseDate": "2024-07-18",
      "lastUpdated": "2024-07-18",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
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
        "context": 128000,
        "output": 16384
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.075
      }
    },
    "unsupported": {
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 0.25,
            "output": 1,
            "cache_read": 0.125
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.1",
      "digest": "8d0fce299d0373af499548b7ca6fca783f4b14f03881c755f4c749168c450aee"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.1"
    },
    "apiID": "gpt-5.1",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-5.1",
      "description": "Sharper GPT-5 generation for coding, product work, and tool-assisted tasks",
      "family": "gpt",
      "releaseDate": "2025-11-13",
      "lastUpdated": "2025-11-13",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 1.25,
        "output": 10,
        "cache_read": 0.125
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 2.5,
            "output": 20,
            "cache_read": 0.25
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 0.625,
            "output": 5,
            "cache_read": 0.0625
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.2",
      "digest": "c1b43b6dbfcba4d6ac0c56511c12a0767af864b37470d56593592bbec054f53d"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.2"
    },
    "apiID": "gpt-5.2",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.2",
      "description": "Reliable GPT generation for broad coding, writing, and tool-assisted product work",
      "family": "gpt",
      "releaseDate": "2025-12-11",
      "lastUpdated": "2025-12-11",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 1.75,
        "output": 14,
        "cache_read": 0.175
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 3.5,
            "output": 28,
            "cache_read": 0.35
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 0.875,
            "output": 7,
            "cache_read": 0.0875
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.2-pro",
      "digest": "d3ae020eabb2a0b6cf49748d09f992a091b7c0bd38891be731f4648c5e0e6ac1"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.2-pro"
    },
    "apiID": "gpt-5.2-pro",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.2 Pro",
      "description": "Higher-accuracy GPT-5.2 variant for tougher reasoning and review workflows",
      "family": "gpt-pro",
      "releaseDate": "2025-12-11",
      "lastUpdated": "2025-12-11",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": false,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 21,
        "output": 168
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "medium",
            "high",
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.3-codex",
      "digest": "cd998e83fe29b1916fa1e07b377c8f80bdabe03e75822b8ed4277b9bd9c98550"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.3-codex"
    },
    "apiID": "gpt-5.3-codex",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-5.3 Codex",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex",
      "releaseDate": "2026-02-05",
      "lastUpdated": "2026-02-05",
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
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 1.75,
        "output": 14,
        "cache_read": 0.175
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 3.5,
            "output": 28,
            "cache_read": 0.35
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.4",
      "digest": "edebe748bc228b48cfecf4d1343dd67f2d2438e2d3bcd3353ae51a3865f3d828"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.4"
    },
    "apiID": "gpt-5.4",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.4",
      "description": "Agent-ready GPT for coding and computer-use workflows at a lower cost",
      "family": "gpt",
      "releaseDate": "2026-03-05",
      "lastUpdated": "2026-03-05",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2.5,
        "output": 15,
        "cache_read": 0.25,
        "tiers": [
          {
            "input": 5,
            "output": 22.5,
            "cache_read": 0.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 5,
          "output": 22.5,
          "cache_read": 0.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 5,
            "output": 30,
            "cache_read": 0.5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 1.25,
            "output": 7.5,
            "cache_read": 0.125
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.4-mini",
      "digest": "785a56bca141fdc47064703e0b0ded00d6551161e8add3a05833ee80aba71246"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.4-mini"
    },
    "apiID": "gpt-5.4-mini",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.4 mini",
      "description": "Strong small GPT for coding subagents, quick tool use, and high-volume work",
      "family": "gpt-mini",
      "releaseDate": "2026-03-17",
      "lastUpdated": "2026-03-17",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 0.75,
        "output": 4.5,
        "cache_read": 0.075
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 1.5,
            "output": 9,
            "cache_read": 0.15
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 0.375,
            "output": 2.25,
            "cache_read": 0.0375
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.4-nano",
      "digest": "467db93008f5f7131fcbaaccf2da41d1cc0a8056c99af6f56739890e4fbf0030"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.4-nano"
    },
    "apiID": "gpt-5.4-nano",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GPT-5.4 nano",
      "description": "Cheapest GPT-5.4 lane for simple routing, extraction, and bulk automation",
      "family": "gpt-nano",
      "releaseDate": "2026-03-17",
      "lastUpdated": "2026-03-17",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 0.2,
        "output": 1.25,
        "cache_read": 0.02
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "flex": {
          "cost": {
            "input": 0.1,
            "output": 0.625,
            "cache_read": 0.01
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.4-pro",
      "digest": "ec365de51fc9b9b6d4b0097cf1720369c4eca5fa3f2efd2ba7fed4e3417d6821"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.4-pro"
    },
    "apiID": "gpt-5.4-pro",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.4 Pro",
      "description": "More exact GPT-5.4 tier for demanding professional reasoning and agent tasks",
      "family": "gpt-pro",
      "releaseDate": "2026-03-05",
      "lastUpdated": "2026-03-05",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": false,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 30,
        "output": 180,
        "tiers": [
          {
            "input": 60,
            "output": 270,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 60,
          "output": 270
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "medium",
            "high",
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.5",
      "digest": "29cb7b122a476dc52d03f45dfc3c3e47c66134f7b21f36920d26cbbb973b26ac"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.5"
    },
    "apiID": "gpt-5.5",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.5",
      "description": "Default frontier GPT for coding, computer use, research, and knowledge work",
      "family": "gpt",
      "releaseDate": "2026-04-23",
      "lastUpdated": "2026-04-23",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 30,
        "cache_read": 0.5,
        "tiers": [
          {
            "input": 10,
            "output": 45,
            "cache_read": 1,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 10,
          "output": 45,
          "cache_read": 1
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "fast": {
          "cost": {
            "input": 12.5,
            "output": 75,
            "cache_read": 1.25
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 2.5,
            "output": 15,
            "cache_read": 0.25
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.5-pro",
      "digest": "7b0ac730b38fae88abcc1511ac3d2e974c4d73a323b6ed44336d044cb57ca066"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.5-pro"
    },
    "apiID": "gpt-5.5-pro",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.5 Pro",
      "description": "Highest-accuracy GPT-5.5 tier for slower, precision-heavy reasoning and coding",
      "family": "gpt-pro",
      "releaseDate": "2026-04-23",
      "lastUpdated": "2026-04-23",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 30,
        "output": 180,
        "tiers": [
          {
            "input": 60,
            "output": 270,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 60,
          "output": 270
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "medium",
            "high",
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.6",
      "digest": "66c5ad52defdfb51888dacd58fbe2facf8cf9e4c054f0a554803eef1c65ecb51"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.6"
    },
    "apiID": "gpt-5.6",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.6",
      "description": "Frontier GPT-5.6 model for complex professional work, coding, and agentic workflows",
      "family": "gpt-sol",
      "releaseDate": "2026-07-09",
      "lastUpdated": "2026-07-09",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 30,
        "cache_read": 0.5,
        "cache_write": 6.25,
        "tiers": [
          {
            "input": 10,
            "output": 45,
            "cache_read": 1,
            "cache_write": 12.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 10,
          "output": 45,
          "cache_read": 1,
          "cache_write": 12.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "output": 60,
            "cache_read": 1,
            "cache_write": 12.5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.6-luna",
      "digest": "2d98199d13c216c9a721c0b4e071f0de925c2f88798bfc1021b046ebd7270ecf"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.6-luna"
    },
    "apiID": "gpt-5.6-luna",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.6 Luna",
      "description": "Cost-efficient GPT-5.6 model for fast, high-volume workloads",
      "family": "gpt-luna",
      "releaseDate": "2026-07-09",
      "lastUpdated": "2026-07-09",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 0.2,
        "output": 1.2,
        "cache_read": 0.02,
        "cache_write": 0.25,
        "tiers": [
          {
            "input": 0.4,
            "output": 1.8,
            "cache_read": 0.04,
            "cache_write": 0.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.4,
          "output": 1.8,
          "cache_read": 0.04,
          "cache_write": 0.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 0.4,
            "output": 2.4,
            "cache_read": 0.04,
            "cache_write": 0.5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 0.1,
            "output": 0.6,
            "cache_read": 0.01,
            "cache_write": 0.125
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.6-sol",
      "digest": "7aa64a4bedb5cfd743e5b289d44f55d352f51d74aa72fb8c0ba05adcf45ebfe9"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.6-sol"
    },
    "apiID": "gpt-5.6-sol",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.6 Sol",
      "description": "Frontier GPT-5.6 model for complex professional work, coding, and agentic workflows",
      "family": "gpt-sol",
      "releaseDate": "2026-07-09",
      "lastUpdated": "2026-07-09",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 30,
        "cache_read": 0.5,
        "cache_write": 6.25,
        "tiers": [
          {
            "input": 10,
            "output": 45,
            "cache_read": 1,
            "cache_write": 12.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 10,
          "output": 45,
          "cache_read": 1,
          "cache_write": 12.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "output": 60,
            "cache_read": 1,
            "cache_write": 12.5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 2.5,
            "output": 15,
            "cache_read": 0.25,
            "cache_write": 3.125
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-5.6-terra",
      "digest": "b9b93c0e0a4987f72d98ea42dbebb5c89b04c7ea688cf037f790669e8e91dcd0"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-5.6-terra"
    },
    "apiID": "gpt-5.6-terra",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.6 Terra",
      "description": "Balanced GPT-5.6 model for capable, cost-efficient everyday work",
      "family": "gpt-terra",
      "releaseDate": "2026-07-09",
      "lastUpdated": "2026-07-09",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 12,
        "cache_read": 0.2,
        "cache_write": 2.5,
        "tiers": [
          {
            "input": 4,
            "output": 18,
            "cache_read": 0.4,
            "cache_write": 5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 18,
          "cache_read": 0.4,
          "cache_write": 5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 4,
            "output": 24,
            "cache_read": 0.4,
            "cache_write": 5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 1,
            "output": 6,
            "cache_read": 0.1,
            "cache_write": 1.25
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6-astra",
      "digest": "8924b36f87f562efee7ec461ccc687272ae66800cea7e7f3e622044eec4b6704"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6-astra"
    },
    "apiID": "gpt-6-astra",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6 Astra",
      "description": "GPT-6 Astra is OpenAI's most capable model for complex reasoning, coding, computer use, research, and document creation.",
      "family": "gpt-astra",
      "releaseDate": "2026-09-04",
      "lastUpdated": "2026-09-04",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 10,
        "output": 50,
        "cache_read": 1,
        "cache_write": 12.5,
        "tiers": [
          {
            "input": 20,
            "output": 75,
            "cache_read": 2,
            "cache_write": 25,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 20,
          "output": 75,
          "cache_read": 2,
          "cache_write": 25
        }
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
            "input": 20,
            "output": 100,
            "cache_read": 2,
            "cache_write": 25
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 5,
            "output": 25,
            "cache_read": 0.5,
            "cache_write": 6.25
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        },
        "ultrafast": {
          "cost": {
            "input": 60,
            "output": 300,
            "cache_read": 6,
            "cache_write": 75
          },
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6-astra-healthcare",
      "digest": "f310fd7624618551632485f44b76989253969bea78e697df69999aa66a944978"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6-astra-healthcare"
    },
    "apiID": "gpt-6-astra-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6 Astra Healthcare",
      "description": "GPT-6 Astra paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-astra",
      "releaseDate": "2026-11-24",
      "lastUpdated": "2026-11-24",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 10,
        "output": 50,
        "cache_read": 1,
        "tiers": [
          {
            "input": 20,
            "output": 75,
            "cache_read": 2,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 20,
          "output": 75,
          "cache_read": 2
        }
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
            "input": 20,
            "output": 100,
            "cache_read": 2
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6-luna",
      "digest": "b06438a699133845489bded0d069e5cdd2758d98386fdd6570fa6010266d43f9"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6-luna"
    },
    "apiID": "gpt-6-luna",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6 Luna",
      "description": "OpenAI's most efficient model for focused, high-volume tasks",
      "family": "gpt-luna",
      "releaseDate": "2026-09-22",
      "lastUpdated": "2026-09-22",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 0.1,
        "output": 0.5,
        "cache_read": 0.01,
        "cache_write": 0.125,
        "tiers": [
          {
            "input": 0.2,
            "output": 0.75,
            "cache_read": 0.02,
            "cache_write": 0.25,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.2,
          "output": 0.75,
          "cache_read": 0.02,
          "cache_write": 0.25
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 0.2,
            "output": 1,
            "cache_read": 0.02,
            "cache_write": 0.25
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 0.05,
            "output": 0.25,
            "cache_read": 0.005,
            "cache_write": 0.0625
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6-luna-healthcare",
      "digest": "85481f472d1336da75e52fb384fef85b760b14f9d67db2f53e9c915eef8838d8"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6-luna-healthcare"
    },
    "apiID": "gpt-6-luna-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6 Luna Healthcare",
      "description": "GPT-6 Luna paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-luna",
      "releaseDate": "2026-12-11",
      "lastUpdated": "2026-12-11",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 0.1,
        "output": 0.5,
        "cache_read": 0.01,
        "cache_write": 0.125,
        "tiers": [
          {
            "input": 0.2,
            "output": 0.75,
            "cache_read": 0.02,
            "cache_write": 0.25,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.2,
          "output": 0.75,
          "cache_read": 0.02,
          "cache_write": 0.25
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 0.2,
            "output": 1,
            "cache_read": 0.02,
            "cache_write": 0.25
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6-sol",
      "digest": "109750d4a195fce093923c22db9326a101ed1f06a087b742d6c940cc574da5ec"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6-sol"
    },
    "apiID": "gpt-6-sol",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6 Sol",
      "description": "OpenAI model for complex coding and agentic workflows",
      "family": "gpt-sol",
      "releaseDate": "2026-09-22",
      "lastUpdated": "2026-09-22",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.2,
        "cache_write": 2.5,
        "tiers": [
          {
            "input": 4,
            "output": 15,
            "cache_read": 0.4,
            "cache_write": 5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 15,
          "cache_read": 0.4,
          "cache_write": 5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 4,
            "output": 20,
            "cache_read": 0.4,
            "cache_write": 5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 1,
            "output": 5,
            "cache_read": 0.1,
            "cache_write": 1.25
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.1-sol",
      "digest": "d6698c897815dec136459f0e8380b335224acaebbe18fed6486096847282eb53"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.1-sol"
    },
    "apiID": "gpt-6.1-sol",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.1 Sol",
      "description": "Near-Astra performance for complex coding, computer use, and professional work at a lower cost.",
      "family": "gpt-sol",
      "releaseDate": "2026-09-29",
      "lastUpdated": "2026-09-29",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.1,
        "cache_write": 2.5,
        "tiers": [
          {
            "input": 4,
            "output": 15,
            "cache_read": 0.2,
            "cache_write": 5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 15,
          "cache_read": 0.2,
          "cache_write": 5
        }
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
            "input": 4,
            "output": 20,
            "cache_read": 0.2,
            "cache_write": 5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 1,
            "output": 5,
            "cache_read": 0.05,
            "cache_write": 1.25
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        },
        "ultrafast": {
          "cost": {
            "input": 12,
            "output": 60,
            "cache_read": 0.6,
            "cache_write": 15
          },
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.1-sol-healthcare",
      "digest": "1cbec1a014753d0b4d9f73f8fcf3da0448177e64de54495810593295c4fed3f5"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.1-sol-healthcare"
    },
    "apiID": "gpt-6.1-sol-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.1 Sol Healthcare",
      "description": "GPT-6.1 Sol paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-sol",
      "releaseDate": "2026-11-24",
      "lastUpdated": "2026-11-24",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.1,
        "tiers": [
          {
            "input": 4,
            "output": 15,
            "cache_read": 0.2,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 15,
          "cache_read": 0.2
        }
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
            "input": 4,
            "output": 20,
            "cache_read": 0.2
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.1-terra",
      "digest": "302b47f456e01fc28f62eaf5e6bbc62e976be8a3b69d5a28ab6e569772e6598f"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.1-terra"
    },
    "apiID": "gpt-6.1-terra",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.1 Terra",
      "description": "Fast, efficient model for visual reasoning, precise computer use, and clear, natural writing.",
      "family": "gpt-terra",
      "releaseDate": "2026-10-26",
      "lastUpdated": "2026-10-26",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 1,
        "output": 5,
        "cache_read": 0.05,
        "cache_write": 1.25,
        "tiers": [
          {
            "input": 2,
            "output": 7.5,
            "cache_read": 0.1,
            "cache_write": 2.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 2,
          "output": 7.5,
          "cache_read": 0.1,
          "cache_write": 2.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 2,
            "output": 10,
            "cache_read": 0.1,
            "cache_write": 2.5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "flex": {
          "cost": {
            "input": 0.5,
            "output": 2.5,
            "cache_read": 0.025,
            "cache_write": 0.625
          },
          "provider": {
            "body": {
              "service_tier": "flex"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.1-terra-healthcare",
      "digest": "1e514b1bf135f4f875191598196d6032e06464a832183794e29af7895e0a63b2"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.1-terra-healthcare"
    },
    "apiID": "gpt-6.1-terra-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.1 Terra Healthcare",
      "description": "GPT-6.1 Terra paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-terra",
      "releaseDate": "2026-12-11",
      "lastUpdated": "2026-12-11",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 1,
        "output": 5,
        "cache_read": 0.05,
        "cache_write": 1.25,
        "tiers": [
          {
            "input": 2,
            "output": 7.5,
            "cache_read": 0.1,
            "cache_write": 2.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 2,
          "output": 7.5,
          "cache_read": 0.1,
          "cache_write": 2.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
            "input": 2,
            "output": 10,
            "cache_read": 0.1,
            "cache_write": 2.5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.2-astra",
      "digest": "09d1428469747455f4800c497ff2a2e2397457004d1541461b71b5497db3a979"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.2-astra"
    },
    "apiID": "gpt-6.2-astra",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.2 Astra",
      "description": "A frontier reasoning model for coding, computer use, and professional work such as slides, spreadsheets, and documents.",
      "family": "gpt-astra",
      "releaseDate": "2026-11-17",
      "lastUpdated": "2026-11-17",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 8,
        "output": 40,
        "cache_read": 0.4,
        "cache_write": 10,
        "tiers": [
          {
            "input": 16,
            "output": 60,
            "cache_read": 0.8,
            "cache_write": 20,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 16,
          "output": 60,
          "cache_read": 0.8,
          "cache_write": 20
        }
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
            "cache_read": 0.8,
            "cache_write": 20
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        },
        "ultrafast": {
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.2-astra-healthcare",
      "digest": "58056107cc068a24b30f775ec96d74e995b2df71435a77b32837d6a8657363ee"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.2-astra-healthcare"
    },
    "apiID": "gpt-6.2-astra-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.2 Astra Healthcare",
      "description": "GPT-6.2 Astra paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-astra",
      "releaseDate": "2026-11-24",
      "lastUpdated": "2026-11-24",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 8,
        "output": 40,
        "cache_read": 0.4,
        "cache_write": 10,
        "tiers": [
          {
            "input": 16,
            "output": 60,
            "cache_read": 0.8,
            "cache_write": 20,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 16,
          "output": 60,
          "cache_read": 0.8,
          "cache_write": 20
        }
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
            "cache_read": 0.8,
            "cache_write": 20
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.2-sol",
      "digest": "655e8f1e2ec0bbc26faaeecd6ba0a4c4cba3e0d5f5f688f51c28d08990ea479d"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.2-sol"
    },
    "apiID": "gpt-6.2-sol",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.2 Sol",
      "description": "An efficient reasoning model for everyday work, multistep agentic workflows, and coding.",
      "family": "gpt-sol",
      "releaseDate": "2026-11-17",
      "lastUpdated": "2026-11-17",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.1,
        "cache_write": 2.5,
        "tiers": [
          {
            "input": 4,
            "output": 15,
            "cache_read": 0.2,
            "cache_write": 5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 15,
          "cache_read": 0.2,
          "cache_write": 5
        }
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
            "input": 4,
            "output": 20,
            "cache_read": 0.2,
            "cache_write": 5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        },
        "pro": {
          "provider": {
            "body": {
              "reasoning": {
                "mode": "pro"
              }
            }
          }
        },
        "ultrafast": {
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.2-sol-healthcare",
      "digest": "f54ccd038f6d812df16acebb7913cf021c6d38223c6efd1a12f2f383940b5584"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.2-sol-healthcare"
    },
    "apiID": "gpt-6.2-sol-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.2 Sol Healthcare",
      "description": "GPT-6.2 Sol paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-sol",
      "releaseDate": "2026-11-24",
      "lastUpdated": "2026-11-24",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 2,
        "output": 10,
        "cache_read": 0.1,
        "cache_write": 2.5,
        "tiers": [
          {
            "input": 4,
            "output": 15,
            "cache_read": 0.2,
            "cache_write": 5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 15,
          "cache_read": 0.2,
          "cache_write": 5
        }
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
            "input": 4,
            "output": 20,
            "cache_read": 0.2,
            "cache_write": 5
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.3-astra",
      "digest": "e30c65e142d35598327ebbec9c02614d0a626edf13b8410d57d94705e9a7782b"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.3-astra"
    },
    "apiID": "gpt-6.3-astra",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.3 Astra",
      "description": "OpenAI's flagship reasoning model for complex coding, visual design, research and professional work, with native audio understanding.",
      "family": "gpt-astra",
      "releaseDate": "2026-12-11",
      "lastUpdated": "2026-12-11",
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
          "pdf",
          "audio"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 8,
        "output": 40,
        "cache_read": 0.4,
        "cache_write": 10,
        "input_audio": 8,
        "tiers": [
          {
            "input": 16,
            "output": 60,
            "cache_read": 0.8,
            "cache_write": 20,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 16,
          "output": 60,
          "cache_read": 0.8,
          "cache_write": 20
        }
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
            "cache_read": 0.8,
            "cache_write": 20,
            "input_audio": 16
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-6.3-astra-healthcare",
      "digest": "aaed023a3cb6e95a9afac1d1e7b1d58d2368462d0c49eb684fcf7281eba2f932"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-6.3-astra-healthcare"
    },
    "apiID": "gpt-6.3-astra-healthcare",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-6.3 Astra Healthcare",
      "description": "GPT-6.3 Astra paired with a harness tailored to clinical questions; its web search uses a dedicated index of medical sources.",
      "family": "gpt-astra",
      "releaseDate": "2026-12-11",
      "lastUpdated": "2026-12-11",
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
          "pdf",
          "audio"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 8,
        "output": 40,
        "cache_read": 0.4,
        "cache_write": 10,
        "tiers": [
          {
            "input": 16,
            "output": 60,
            "cache_read": 0.8,
            "cache_write": 20,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 16,
          "output": 60,
          "cache_read": 0.8,
          "cache_write": 20
        }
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
            "cache_read": 0.8,
            "cache_write": 20
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/gpt-daybreak-blue-latest",
      "digest": "3d429556c05424367c4f8c99bb6e919c7382e8acd985dd46fc27eadfc2c2030d"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-daybreak-blue-latest"
    },
    "apiID": "gpt-daybreak-blue-latest",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Daybreak Blue",
      "description": "Alias for flagship general-purpose models with safeguards for defensive cybersecurity work",
      "family": "gpt-sol",
      "releaseDate": "2026-08-07",
      "lastUpdated": "2026-08-07",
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
        "context": 1050000,
        "input": 922000,
        "output": 128000
      },
      "cost": {
        "input": 5,
        "output": 30,
        "cache_read": 0.5,
        "cache_write": 6.25,
        "tiers": [
          {
            "input": 10,
            "output": 45,
            "cache_read": 1,
            "cache_write": 12.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 10,
          "output": 45,
          "cache_read": 1,
          "cache_write": 12.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
      "provider": "openai",
      "path": "providers/openai/models/gpt-daybreak-red-latest",
      "digest": "821a951ac3704210d052cede46813e80ad3692b850e2b621a1253acfd112b1b8"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-daybreak-red-latest"
    },
    "apiID": "gpt-daybreak-red-latest",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Daybreak Red",
      "description": "Alias for advanced cybersecurity models for authorized vulnerability research and security testing",
      "family": "gpt",
      "releaseDate": "2026-08-07",
      "lastUpdated": "2026-08-07",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 400000,
        "input": 272000,
        "output": 128000
      },
      "cost": {
        "input": 12.5,
        "output": 75,
        "cache_read": 1.25,
        "cache_write": 15.625
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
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
      "provider": "openai",
      "path": "providers/openai/models/gpt-image-2",
      "digest": "4bea5214339254d74061e29a9ffd1e402ee8b57fbc53b4b96cc3c26b51a62ce8"
    },
    "local": {
      "provider": "openai",
      "id": "gpt-image-2"
    },
    "apiID": "gpt-image-2",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "gpt-image-2",
      "description": "Image model for prompt-driven generation, editing, and visual design workflows",
      "family": "gpt-image",
      "releaseDate": "2026-04-21",
      "lastUpdated": "2026-04-21",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
        "temperature": false,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "image"
        ]
      },
      "limit": {
        "context": 0,
        "input": 0,
        "output": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/text-embedding-3-large",
      "digest": "8ee12b2e6d0fe5c6bc237adc0023a34553a8f4bd9c0db637337b3067deebc6b4"
    },
    "local": {
      "provider": "openai",
      "id": "text-embedding-3-large"
    },
    "apiID": "text-embedding-3-large",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "text-embedding-3-large",
      "description": "Embedding model for semantic search, retrieval, clustering, and ranking pipelines",
      "family": "text-embedding",
      "releaseDate": "2024-01-25",
      "lastUpdated": "2024-01-25",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": false,
        "temperature": false,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 8191,
        "output": 3072
      },
      "cost": {
        "input": 0.13,
        "output": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/text-embedding-3-small",
      "digest": "9508a3591ff0fa086acbdcf90a580e2ab51df8c6526cdad0fcc7e412aad4fe20"
    },
    "local": {
      "provider": "openai",
      "id": "text-embedding-3-small"
    },
    "apiID": "text-embedding-3-small",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "text-embedding-3-small",
      "description": "Embedding model for semantic search, retrieval, clustering, and ranking pipelines",
      "family": "text-embedding",
      "releaseDate": "2024-01-25",
      "lastUpdated": "2024-01-25",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": false,
        "temperature": false,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 8191,
        "output": 1536
      },
      "cost": {
        "input": 0.02,
        "output": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "openai",
      "path": "providers/openai/models/text-embedding-ada-002",
      "digest": "dc94969e9e823cef7edeea82892be6799babcd77327a86272ca970561c5ecb4a"
    },
    "local": {
      "provider": "openai",
      "id": "text-embedding-ada-002"
    },
    "apiID": "text-embedding-ada-002",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "text-embedding-ada-002",
      "description": "Embedding model for semantic search, retrieval, clustering, and ranking pipelines",
      "family": "text-embedding",
      "releaseDate": "2022-12-15",
      "lastUpdated": "2022-12-15",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": false,
        "temperature": false,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 8192,
        "output": 1536
      },
      "cost": {
        "input": 0.1,
        "output": 0
      }
    },
    "unsupported": {}
  }
] as const satisfies ReadonlyArray<GeneratedModel>
