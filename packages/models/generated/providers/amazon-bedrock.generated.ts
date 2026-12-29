import type { GeneratedModel } from "../../src/normalized.js"

export const models = [
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/amazon.nova-2-lite-v1:0",
      "digest": "22722e3015929cb398f0b6c184207043ac67c819e6a5c5ab3230f8457245c16e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "amazon.nova-2-lite-v1:0"
    },
    "apiID": "amazon.nova-2-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova 2 Lite",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "nova-lite",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 65535
      },
      "cost": {
        "input": 0.33,
        "output": 2.75,
        "cache_read": 0.0825,
        "cache_write": 0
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
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/amazon.nova-lite-v1:0",
      "digest": "13afb1cda94ad977a1f4262078f99294b86c08c438d93cc4f28959f30f4c6cc7"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "amazon.nova-lite-v1:0"
    },
    "apiID": "amazon.nova-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Lite",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-lite",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.06,
        "output": 0.24,
        "cache_read": 0.015,
        "cache_write": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/amazon.nova-micro-v1:0",
      "digest": "0fdec1a9110685446bcb56a883084d51a6a12bd59f93dbdcfbb2ef66f534800f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "amazon.nova-micro-v1:0"
    },
    "apiID": "amazon.nova-micro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Micro",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-micro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 10000
      },
      "cost": {
        "input": 0.035,
        "output": 0.14,
        "cache_read": 0.00875,
        "cache_write": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/amazon.nova-pro-v1:0",
      "digest": "a440c5f02da34cad658258a1a4169246b1a8c7dba8d54a66fcb723444b15532c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "amazon.nova-pro-v1:0"
    },
    "apiID": "amazon.nova-pro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Pro",
      "description": "Flagship model for demanding analysis, coding, and production agent workflows",
      "family": "nova-pro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.8,
        "output": 3.2,
        "cache_read": 0.2,
        "cache_write": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-fable-5",
      "digest": "291e4870587c9e9fe50e33bd95b8aeb23b4df6a50a1d787cc9eaa508d6a0991c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-fable-5"
    },
    "apiID": "anthropic.claude-fable-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5",
      "description": "Claude model for creative writing, analysis, and controlled agent workflows",
      "family": "claude-fable",
      "releaseDate": "2026-06-09",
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
        "input": 11,
        "output": 55,
        "cache_read": 1.1,
        "cache_write": 13.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-fable-5-1",
      "digest": "f5be4df1525d509e90989ee6289d2cb7b0eecf85f3fb29a372baa130ede9a445"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-fable-5-1"
    },
    "apiID": "anthropic.claude-fable-5-1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 11,
        "output": 55,
        "cache_read": 0.275,
        "cache_write": 13.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-fable-5-2",
      "digest": "80f5f75aade438c0097144345527b1c8c3afd9115e9d7bc36a572deb2dbcc850"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-fable-5-2"
    },
    "apiID": "anthropic.claude-fable-5-2",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.22,
        "cache_write": 11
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "7becce342cbaf25d1ade12f6970074501a628cf21f2724b0921078c16861ce9f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.11,
        "cache_write": 1.375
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-haiku-5-5",
      "digest": "7e01e4d1697c78bd024764b4019c6aa52eff4d655ee32c8b803ad0ad4a778570"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-haiku-5-5"
    },
    "apiID": "anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-4-1-20250805-v1:0",
      "digest": "7759df7cad52fc793de51add09b4917148ec86f5486351ea94977769c3cd0299"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-4-1-20250805-v1:0"
    },
    "apiID": "anthropic.claude-opus-4-1-20250805-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.1",
      "description": "Flagship Claude model for deep reasoning, coding, and long-horizon agents",
      "family": "claude-opus",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 32000
      },
      "cost": {
        "input": 15,
        "output": 75,
        "cache_read": 1.5,
        "cache_write": 18.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-4-5-20251101-v1:0",
      "digest": "854c7ec349821f5ad0f5519bc5e981cc72f7f5e10fc1472740d574f9a582ea96"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-4-5-20251101-v1:0"
    },
    "apiID": "anthropic.claude-opus-4-5-20251101-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-4-6-v1",
      "digest": "4b7d068a87ddd52a6a21d5eb82a3950f62f94a2a95c6804d6ce373b0405d459e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-4-6-v1"
    },
    "apiID": "anthropic.claude-opus-4-6-v1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.6",
      "description": "High-end Claude for difficult coding, planning, and slower expert reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-02-05",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-4-7",
      "digest": "a8adbb64a39dab0e004baccde11405b35b6cf150882936a49e78fbf5c166a897"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-4-7"
    },
    "apiID": "anthropic.claude-opus-4-7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.7",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-4-8",
      "digest": "b2d38a370e90f113dfe2e4a23f1037f7c7b304e7dca2e78b671cd170504c80ce"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-4-8"
    },
    "apiID": "anthropic.claude-opus-4-8",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-5",
      "digest": "cb10612ee2d7245b1c07a75883e7a551f98cb02be7072a19b306296dca3773fc"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-5"
    },
    "apiID": "anthropic.claude-opus-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-opus-5-5",
      "digest": "d2d317f50edb75d31134b1880fbff30d835f99ca5522434d3cfe879df5375107"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-opus-5-5"
    },
    "apiID": "anthropic.claude-opus-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-sonnet-4-5-20250929-v1:0",
      "digest": "6930d4388a833f20d18733cea1e5d7c62aa84e779998fd577f08d9c26a0a191c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-sonnet-4-5-20250929-v1:0"
    },
    "apiID": "anthropic.claude-sonnet-4-5-20250929-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.5",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-09-29",
      "lastUpdated": "2025-09-29",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-sonnet-4-6",
      "digest": "ab01b90e9f2a4251b1b9746887184728bf74c96de51fd2430200fa3abe9dae84"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-sonnet-4-6"
    },
    "apiID": "anthropic.claude-sonnet-4-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-sonnet-5",
      "digest": "f533d90b101ecb4b0b993a1d9bf25ce85ae76659f5814b6476b19c38ca054404"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-sonnet-5"
    },
    "apiID": "anthropic.claude-sonnet-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-30",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/anthropic.claude-sonnet-5-5",
      "digest": "f9fb82f0a9aa64716ad695d2e0e7a143a1fec9cee164d21ce98dc068e3146ee7"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "anthropic.claude-sonnet-5-5"
    },
    "apiID": "anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/apac.amazon.nova-lite-v1:0",
      "digest": "b8d2718c5793336c2b75214782a9174e5499c06970f77bdbed15df781cb9e6e2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "apac.amazon.nova-lite-v1:0"
    },
    "apiID": "apac.amazon.nova-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Lite (APAC)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-lite",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.063,
        "output": 0.252,
        "cache_read": 0.01575,
        "cache_write": 0.063
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/apac.amazon.nova-micro-v1:0",
      "digest": "4cf7be1cc10ac83866754ee86545f2d56ece74d9774736804ec22cc2c9b172b8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "apac.amazon.nova-micro-v1:0"
    },
    "apiID": "apac.amazon.nova-micro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Micro (APAC)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-micro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 10000
      },
      "cost": {
        "input": 0.037,
        "output": 0.148,
        "cache_read": 0.00925,
        "cache_write": 0.037
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/apac.amazon.nova-pro-v1:0",
      "digest": "f5e7065e4350863b74baa5dda2103a66a689c19a02dc2202f9281957260b3409"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "apac.amazon.nova-pro-v1:0"
    },
    "apiID": "apac.amazon.nova-pro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Pro (APAC)",
      "description": "Flagship model for demanding analysis, coding, and production agent workflows",
      "family": "nova-pro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.84,
        "output": 3.36,
        "cache_read": 0.21,
        "cache_write": 0.84
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "32f554726a2979f4cc66100a982d662b65e42056dc3816ef9c84223ad1405a27"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "au.anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 4.5 (AU)",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.11,
        "cache_write": 1.375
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-haiku-5-5",
      "digest": "3c9512a2cd96db14cdc4ebe53642c1011d2681aeb67835b9c71298e3bc58c203"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-haiku-5-5"
    },
    "apiID": "au.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (AU)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-opus-4-6-v1",
      "digest": "1bf663e0ecf8b393c7618dacb4d2e8159e567a54712a4fc053eb698662fe5fd8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-opus-4-6-v1"
    },
    "apiID": "au.anthropic.claude-opus-4-6-v1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "AU Anthropic Claude Opus 4.6",
      "description": "High-end Claude for difficult coding, planning, and slower expert reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-02-05",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-opus-4-7",
      "digest": "57fd54e9f34382860f14d9aac5257e65609dca63ef25365f593105791a2961a3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-opus-4-7"
    },
    "apiID": "au.anthropic.claude-opus-4-7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.7 (AU)",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-opus-4-8",
      "digest": "eb8de7a74dcb544b1c95ace4063eb51c7e667ba46fbecc7a4aea326f6825c28c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-opus-4-8"
    },
    "apiID": "au.anthropic.claude-opus-4-8",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.8 (AU)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-opus-5",
      "digest": "d3cbc692f279d034559b526dc7b9b013cad530b76b5e100a6f513eb3ead2ba96"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-opus-5"
    },
    "apiID": "au.anthropic.claude-opus-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5 (AU)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-opus-5-5",
      "digest": "1f5c92b8906a1e95efe673c9486c27ec0738588e41277def8225dc66533bfb64"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-opus-5-5"
    },
    "apiID": "au.anthropic.claude-opus-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.5 (AU)",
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
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-sonnet-4-5-20250929-v1:0",
      "digest": "e23e0f79312149415f753676b3bbb378b3e23a5fdb1ee82c55baae09cf7502ec"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-sonnet-4-5-20250929-v1:0"
    },
    "apiID": "au.anthropic.claude-sonnet-4-5-20250929-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.5 (AU)",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-09-29",
      "lastUpdated": "2025-09-29",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-sonnet-4-6",
      "digest": "edd646aaae4c39f496d6a261206e3431b27881c5a44ddd2a48965f637e962a6f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-sonnet-4-6"
    },
    "apiID": "au.anthropic.claude-sonnet-4-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "AU Anthropic Claude Sonnet 4.6",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-sonnet-5",
      "digest": "001aa72c4a0f9ad7efcb9969b8a6fb19e6cad1ea6dfc825ee7eae8dcae01fd5f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-sonnet-5"
    },
    "apiID": "au.anthropic.claude-sonnet-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5 (AU)",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-30",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/au.anthropic.claude-sonnet-5-5",
      "digest": "12dfd4880d8082084073591a6d3291af700bfc30ce7a29df4e515d150556f750"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "au.anthropic.claude-sonnet-5-5"
    },
    "apiID": "au.anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.5 (AU)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/ca.amazon.nova-lite-v1:0",
      "digest": "58a2d39aed371db223d8d58044fc751893878ba8b70e0e914ec1959dd82a5d3a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "ca.amazon.nova-lite-v1:0"
    },
    "apiID": "ca.amazon.nova-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Lite (CA)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-lite",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.064,
        "output": 0.256,
        "cache_read": 0.016,
        "cache_write": 0.064
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/ca.anthropic.claude-haiku-5-5",
      "digest": "d63721f46fdd52c035fc808d623149aa1abcdc4e79288b53d0aa1508975e222e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "ca.anthropic.claude-haiku-5-5"
    },
    "apiID": "ca.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (Canada)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/ca.anthropic.claude-sonnet-5-5",
      "digest": "2e4c7cc80f59df69eae5feaa2297354adb5f405325ed6dc3082d3f6b981dc6c0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "ca.anthropic.claude-sonnet-5-5"
    },
    "apiID": "ca.anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.5 (Canada)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/deepseek.r1-v1:0",
      "digest": "0f53cd1ad1fc88229d7b21a0c1230f29a388de54b26d8e0cef547033088ad2af"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "deepseek.r1-v1:0"
    },
    "apiID": "deepseek.r1-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "DeepSeek-R1",
      "description": "Classic open reasoning model for transparent math, coding, and deliberate problem solving",
      "family": "deepseek-r",
      "releaseDate": "2025-01-20",
      "lastUpdated": "2025-05-29",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 32768
      },
      "cost": {
        "input": 1.35,
        "output": 5.4
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/deepseek.v3-v1:0",
      "digest": "641aab87b30121d5aa3e8b06d2f38ed279a9f3e227f0d351ecc7d9a812c3139e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "deepseek.v3-v1:0"
    },
    "apiID": "deepseek.v3-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "DeepSeek-V3.1",
      "description": "Hybrid-reasoning DeepSeek model with thinking and non-thinking modes",
      "family": "deepseek",
      "releaseDate": "2025-08-21",
      "lastUpdated": "2025-09-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 163840,
        "output": 81920
      },
      "cost": {
        "input": 0.58,
        "output": 1.68
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/deepseek.v3.2",
      "digest": "c54d43b5efd01ae74131321bb04c55098c165d3b8fa207e2d54fbbf3055ea973"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "deepseek.v3.2"
    },
    "apiID": "deepseek.v3.2",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "DeepSeek V3.2",
      "description": "Hybrid-reasoning DeepSeek model with thinking and non-thinking modes, sparse attention, and tool-use",
      "family": "deepseek",
      "releaseDate": "2025-12-01",
      "lastUpdated": "2026-02-06",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 163840,
        "output": 81920
      },
      "cost": {
        "input": 0.62,
        "output": 1.85
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.amazon.nova-2-lite-v1:0",
      "digest": "5c1df57611a08fc28846e030ab8d22d103d17db87b2190455931fa128a4dce24"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.amazon.nova-2-lite-v1:0"
    },
    "apiID": "eu.amazon.nova-2-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova 2 Lite (EU)",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "nova-lite",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 65535
      },
      "cost": {
        "input": 0.374,
        "output": 3.157,
        "cache_read": 0.0935,
        "cache_write": 0.374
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
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.amazon.nova-lite-v1:0",
      "digest": "0b76d06507c5dd0c9591b00a4e9c1fa4ff26a94ede0ca1d713dfa46c115546a5"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.amazon.nova-lite-v1:0"
    },
    "apiID": "eu.amazon.nova-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Lite (EU)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-lite",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.069,
        "output": 0.276,
        "cache_read": 0.01725,
        "cache_write": 0.069
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.amazon.nova-micro-v1:0",
      "digest": "fdeeae1fd9ca78dce4fffb842488baf9b22cd0bd72584a2a3e7167a00b201917"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.amazon.nova-micro-v1:0"
    },
    "apiID": "eu.amazon.nova-micro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Micro (EU)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-micro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 10000
      },
      "cost": {
        "input": 0.04,
        "output": 0.16,
        "cache_read": 0.01,
        "cache_write": 0.04
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.amazon.nova-pro-v1:0",
      "digest": "a4c8262d40a1aa0c2e15e95a6e562ae265d29fd234e644bc26fbff1dacb52888"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.amazon.nova-pro-v1:0"
    },
    "apiID": "eu.amazon.nova-pro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Pro (EU)",
      "description": "Flagship model for demanding analysis, coding, and production agent workflows",
      "family": "nova-pro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.92,
        "output": 3.68,
        "cache_read": 0.23,
        "cache_write": 0.92
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-fable-5-2",
      "digest": "e731e55d8e7da81346c3c888fa37a5907a48cf91114c0ea9baa077c1aa0c5ff3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-fable-5-2"
    },
    "apiID": "eu.anthropic.claude-fable-5-2",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5.2 (EU)",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.22,
        "cache_write": 11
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "35a090cf2a369cefb18c1f5da01b54383290e71464fcffefcce595e325409dcd"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "eu.anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 4.5 (EU)",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.11,
        "cache_write": 1.375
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-haiku-5-5",
      "digest": "77e4788816b3f9ac4d54897a891f15fb3a135b7d50fcad7c9f7226c101a1e191"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-haiku-5-5"
    },
    "apiID": "eu.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (EU)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-opus-4-5-20251101-v1:0",
      "digest": "d430c328ea7cbc317461d66fa0347a3b5eaa82063196ec7fb358e65eb581a0ec"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-opus-4-5-20251101-v1:0"
    },
    "apiID": "eu.anthropic.claude-opus-4-5-20251101-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.5 (EU)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-opus-4-6-v1",
      "digest": "39d1280b2c0df7e99096882e3a52d83f72ec268b5fe1ecdf30a8d245198ce7e3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-opus-4-6-v1"
    },
    "apiID": "eu.anthropic.claude-opus-4-6-v1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.6 (EU)",
      "description": "High-end Claude for difficult coding, planning, and slower expert reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-02-05",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-opus-4-7",
      "digest": "dbd0b5489eede6dd9f78120c4a12871fb998a5b21ba0ba22db0aef03d3f84595"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-opus-4-7"
    },
    "apiID": "eu.anthropic.claude-opus-4-7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.7 (EU)",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-opus-4-8",
      "digest": "548dab175183dfac9c68c7ef00f4c432f67de971258f355ae46b54ab3da06be7"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-opus-4-8"
    },
    "apiID": "eu.anthropic.claude-opus-4-8",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.8 (EU)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-opus-5",
      "digest": "b63abda9f3747042729774aad35fc259f6fcb0f33b17fa2561158c5b31d1086c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-opus-5"
    },
    "apiID": "eu.anthropic.claude-opus-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5 (EU)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-opus-5-5",
      "digest": "2da79b256fe94c8ecd7e0227570f0dd24ce150b1c32109206b6047ba6a164e9f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-opus-5-5"
    },
    "apiID": "eu.anthropic.claude-opus-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.5 (EU)",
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
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-sonnet-4-5-20250929-v1:0",
      "digest": "536a15ba958970a9575321e3af093fea6cafa920422e7a0f52921e5ad691df2d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-sonnet-4-5-20250929-v1:0"
    },
    "apiID": "eu.anthropic.claude-sonnet-4-5-20250929-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.5 (EU)",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-09-29",
      "lastUpdated": "2025-09-29",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-sonnet-4-6",
      "digest": "2640fc74efa69bdc014d9f83b8755ad75d412d1184b25dc098973b13c0a046ad"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-sonnet-4-6"
    },
    "apiID": "eu.anthropic.claude-sonnet-4-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.6 (EU)",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-sonnet-5",
      "digest": "fc1db80cbd303664b3d28257b0859c4f91e573e63a500a075dc556475f2981ca"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-sonnet-5"
    },
    "apiID": "eu.anthropic.claude-sonnet-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5 (EU)",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-30",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.anthropic.claude-sonnet-5-5",
      "digest": "f807d8069b6307d3df8f6250a28d09784c330fb1f1c4c74702b12135fe31eaa3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.anthropic.claude-sonnet-5-5"
    },
    "apiID": "eu.anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.5 (EU)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/eu.mistral.pixtral-large-2502-v1:0",
      "digest": "4a02daf0d58864c344debdc1fbecb5036731b3cb8202e08484a4e87270039353"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "eu.mistral.pixtral-large-2502-v1:0"
    },
    "apiID": "eu.mistral.pixtral-large-2502-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Pixtral Large (25.02) (EU)",
      "description": "Mistral vision-language model for image understanding and multimodal chat",
      "family": "pixtral-large",
      "releaseDate": "2025-04-08",
      "lastUpdated": "2025-04-08",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 131072,
        "output": 131072
      },
      "cost": {
        "input": 2,
        "output": 6
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.amazon.ergo-1.0",
      "digest": "5e158600274dcc959ee9b28dbe8ad447e980236ad2b274f7be8af71d263e6dd0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.amazon.ergo-1.0"
    },
    "apiID": "global.amazon.ergo-1.0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Ergo 1.0 (Global)",
      "description": "Open-weights agentic reasoning model for software engineering and long-running professional work",
      "family": "ergo",
      "releaseDate": "2026-12-01",
      "lastUpdated": "2026-12-01",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 1,
        "output": 3,
        "cache_read": 0.03,
        "cache_write": 1.25
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.amazon.nova-2-lite-v1:0",
      "digest": "57479915f5a39dbd58ea7720209af965883eabf1ba48c0b3d8bea3a39435c248"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.amazon.nova-2-lite-v1:0"
    },
    "apiID": "global.amazon.nova-2-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova 2 Lite (Global)",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "nova-lite",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 65535
      },
      "cost": {
        "input": 0.3,
        "output": 2.5,
        "cache_read": 0.075,
        "cache_write": 0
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
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-fable-5",
      "digest": "51f74308e144d8c0909baf4c772aea154ecb6fe6fe4c3a26d975d24d80d67c08"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-fable-5"
    },
    "apiID": "global.anthropic.claude-fable-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5 (Global)",
      "description": "Claude model for creative writing, analysis, and controlled agent workflows",
      "family": "claude-fable",
      "releaseDate": "2026-06-09",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-fable-5-1",
      "digest": "7891f5cf5e4d65c65535bcbfc70fc49ded43e4d2727fe3939921c308a34868dc"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-fable-5-1"
    },
    "apiID": "global.anthropic.claude-fable-5-1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5.1 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-fable-5-2",
      "digest": "c06cf422aa8a7e2a3f5dd4f37481fdf2a8e850339a34e73639c83592c74ce3f0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-fable-5-2"
    },
    "apiID": "global.anthropic.claude-fable-5-2",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5.2 (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "ba04ec933680c5509fc3d85c6130894a679f534d295ff19343e35b809feefd86"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "global.anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 4.5 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-haiku-5-5",
      "digest": "417d29338b1e3509e007086315e22337beca099bf197cc7029e95efbc3174135"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-haiku-5-5"
    },
    "apiID": "global.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-4-5-20251101-v1:0",
      "digest": "c6a482b71530bcbbbcb8679fb583ef79c79c3d704a4330ac3fe188c3eefe4955"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-4-5-20251101-v1:0"
    },
    "apiID": "global.anthropic.claude-opus-4-5-20251101-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.5 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-4-6-v1",
      "digest": "86d9188fb6563a8fd551247a7a054ad51d37feddd50dc406b056080c1c46ea93"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-4-6-v1"
    },
    "apiID": "global.anthropic.claude-opus-4-6-v1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.6 (Global)",
      "description": "High-end Claude for difficult coding, planning, and slower expert reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-02-05",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-4-7",
      "digest": "a5330f4228d773271394f6c89463e04f2879cf22b8464e9cf55196f92c6cb4f3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-4-7"
    },
    "apiID": "global.anthropic.claude-opus-4-7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.7 (Global)",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-4-8",
      "digest": "fedb153d3b59333c94513ef7589fa6bfb2a26336abd9e403aa3dc70a9f453fd9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-4-8"
    },
    "apiID": "global.anthropic.claude-opus-4-8",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.8 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-5",
      "digest": "6ee0db603a55c0514040ac089b314afc0fe848109b32a9e176f0ad69f8f639f8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-5"
    },
    "apiID": "global.anthropic.claude-opus-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5 (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-5-5",
      "digest": "61068f545ad3018c3d8ada6e6d34a5ea238e64db36ee1e99bd60b5511af3ee89"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-5-5"
    },
    "apiID": "global.anthropic.claude-opus-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.5 (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-opus-5-6",
      "digest": "40efa118938b0538d2e5b6d219dc0a2c370f9e72081a7d7cd03482362a7bd46a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-opus-5-6"
    },
    "apiID": "global.anthropic.claude-opus-5-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.6 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-sonnet-4-5-20250929-v1:0",
      "digest": "b43011000824971e3300ab1fbd8e00eb149f08c9f2e3ac340a6c1d56e34f7e1d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-sonnet-4-5-20250929-v1:0"
    },
    "apiID": "global.anthropic.claude-sonnet-4-5-20250929-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.5 (Global)",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-09-29",
      "lastUpdated": "2025-09-29",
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
          "type": "budget_tokens",
          "min": 1024
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-sonnet-4-6",
      "digest": "d103fa8651659f5bd07c756da561adb66fe1e4493532cc256cfb639685475340"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-sonnet-4-6"
    },
    "apiID": "global.anthropic.claude-sonnet-4-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.6 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-sonnet-5",
      "digest": "db9dc0f3185171c4f390ca800a5d9c653293ae5f454d900d58cad4b4bd34c987"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-sonnet-5"
    },
    "apiID": "global.anthropic.claude-sonnet-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5 (Global)",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-30",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-sonnet-5-5",
      "digest": "7a40e62d3934059dfe6df53cf40ef3640b2723e43d7c439cf0fb5657f1cf2cef"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-sonnet-5-5"
    },
    "apiID": "global.anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.5 (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.anthropic.claude-sonnet-5-6",
      "digest": "985c4a7ddad7ffc5611c6054196975d00d7117d161caeb9262e01f85211242d8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.anthropic.claude-sonnet-5-6"
    },
    "apiID": "global.anthropic.claude-sonnet-5-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.6 (Global)",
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
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.moonshotai.kimi-k3",
      "digest": "bcc834aa2a47917ae2ad0922dece8a089c3124542b5c670a82d6e648c3b77c98"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.moonshotai.kimi-k3"
    },
    "apiID": "global.moonshotai.kimi-k3",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K3 (Global)",
      "description": "Multimodal Kimi model with 1M context and always-on thinking for long-horizon agent work",
      "family": "kimi",
      "releaseDate": "2026-07-16",
      "lastUpdated": "2026-07-16",
      "openWeights": true,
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
        "context": 1048576,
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
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.moonshotai.kimi-k3.1",
      "digest": "9059c011d3113b64322ac80e0a915720db648d8a67039482ce48277c9662f89e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.moonshotai.kimi-k3.1"
    },
    "apiID": "global.moonshotai.kimi-k3.1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K3.1 Pro Highspeed (Global)",
      "description": "Faster-serving Kimi K3.1 Pro with a 1M-token context window and always-on reasoning",
      "family": "kimi-pro",
      "releaseDate": "2026-10-23",
      "lastUpdated": "2026-10-23",
      "openWeights": true,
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
        "context": 1048576,
        "output": 1048576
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-5.6-luna",
      "digest": "5893ae71c72357387e504760473d8af50a1063f0d320234711b16f0c274b5b66"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-5.6-luna"
    },
    "apiID": "global.openai.gpt-5.6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Luna (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-5.6-sol",
      "digest": "bf2aa68785c24049ad6495968ecd2c57a2cca19c126c052648f5902c8cc5e51e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-5.6-sol"
    },
    "apiID": "global.openai.gpt-5.6-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Sol (Global)",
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-5.6-terra",
      "digest": "1a7a86baf4e0e0fb0c2c38870121cc0f6d97b9c3cda5a74190f0a237ca2aa451"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-5.6-terra"
    },
    "apiID": "global.openai.gpt-5.6-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Terra (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6-astra",
      "digest": "6762536989f5bd7b41b19abb776a6744ce2d2ddab80ef41307d03181ddf1c4e7"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6-astra"
    },
    "apiID": "global.openai.gpt-6-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6 Astra (Global)",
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
        "ultrafast": {
          "cost": {
            "input": 60,
            "output": 300,
            "cache_read": 6,
            "cache_write": 75
          },
          "provider": {
            "body": {
              "additionalModelRequestFields": {
                "service_tier": "ultrafast"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6-luna",
      "digest": "0f8f043fe89692a522672142550b051e2e5628e26ccbe2b96c87361a0f6fb622"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6-luna"
    },
    "apiID": "global.openai.gpt-6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6 Luna (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6-sol",
      "digest": "7665133cda6f3457be93b11eb840bf1c2676dffeb5a82f61523642f7d30454dc"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6-sol"
    },
    "apiID": "global.openai.gpt-6-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6 Sol (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6.1-sol",
      "digest": "c70ac0919d64c25957bcb1a62ecdf76d3d0c63f87366733807b7ea44ba4654e2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6.1-sol"
    },
    "apiID": "global.openai.gpt-6.1-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.1 Sol (Global)",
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
        "ultrafast": {
          "cost": {
            "input": 12,
            "output": 60,
            "cache_read": 0.6,
            "cache_write": 15
          },
          "provider": {
            "body": {
              "additionalModelRequestFields": {
                "service_tier": "ultrafast"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6.1-terra",
      "digest": "d2ea765a084931e3cd7b0e1bff431e3ccf60e747f81a4f0d5104e9b0679f470a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6.1-terra"
    },
    "apiID": "global.openai.gpt-6.1-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.1 Terra (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6.2-astra",
      "digest": "f4fcec6ddc1021db820e1785d9390656ac451169cb1ea4dfd67908c8a9938363"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6.2-astra"
    },
    "apiID": "global.openai.gpt-6.2-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.2 Astra (Global)",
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
        "ultrafast": {
          "provider": {
            "body": {
              "additionalModelRequestFields": {
                "service_tier": "ultrafast"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6.2-sol",
      "digest": "229881d9daf39f9af6582b2218fc1fb551af34d6c69a25d39f7191c7c1309cbd"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6.2-sol"
    },
    "apiID": "global.openai.gpt-6.2-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.2 Sol (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.openai.gpt-6.3-astra",
      "digest": "67be7646175977b775d36446b496718b1d07f208ef7321caee7f1cbd49c5d3b2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.openai.gpt-6.3-astra"
    },
    "apiID": "global.openai.gpt-6.3-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.3 Astra (Global)",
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.xai.grok-4.6",
      "digest": "6b5fbda143206d01caddb69e3c66612ce733f1d621c5b2682f8f332488421f88"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.xai.grok-4.6"
    },
    "apiID": "global.xai.grok-4.6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Grok 4.6 (Global)",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-08-12",
      "lastUpdated": "2026-08-18",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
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
        "context": 500000,
        "output": 500000
      },
      "cost": {
        "input": 2,
        "output": 6,
        "cache_read": 0.5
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
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.xai.grok-4.7",
      "digest": "092eb6f7012fd0b9c0a5c527fe99ff08987859c87319a1d37e6e648c135b34ba"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.xai.grok-4.7"
    },
    "apiID": "global.xai.grok-4.7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Grok 4.7 (Global)",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-09-21",
      "lastUpdated": "2026-09-28",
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
        "context": 524288,
        "output": 524288
      },
      "cost": {
        "input": 2,
        "output": 6,
        "cache_read": 0.5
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
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.zai.glm-5.3",
      "digest": "082e1b4ee52981fa7d1655e087e58d86949882ea243ef804882c5a424957c474"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.zai.glm-5.3"
    },
    "apiID": "global.zai.glm-5.3",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "GLM-5.3 (Global)",
      "description": "Flagship GLM model for long-horizon coding, agents, and complex project delivery",
      "family": "glm",
      "releaseDate": "2026-08-14",
      "lastUpdated": "2026-08-14",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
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
        "input": 1.68,
        "output": 5.28,
        "cache_read": 0.312,
        "cache_write": 2.1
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
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/global.zai.glm-5.4",
      "digest": "ea21997f13e62bcd3570049d320dacce2c40fddb50b225e4a451b8e9b260b402"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "global.zai.glm-5.4"
    },
    "apiID": "global.zai.glm-5.4",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GLM-5.4 (Global)",
      "description": "Multimodal GLM flagship model for coding, agents, and complex project delivery",
      "family": "glm",
      "releaseDate": "2026-11-23",
      "lastUpdated": "2026-11-23",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 131072
      },
      "cost": {
        "input": 1.4,
        "output": 4.4,
        "cache_read": 0.26,
        "cache_write": 1.75
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "high",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/google.gemma-3-12b-it",
      "digest": "be783d392bb305522fc303feeb314ffd8d9fef02a5920e905313dac2f567b0af"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "google.gemma-3-12b-it"
    },
    "apiID": "google.gemma-3-12b-it",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Gemma 3 12B IT",
      "description": "Open multimodal Gemma instruction model for multilingual text generation and image understanding",
      "family": "gemma",
      "releaseDate": "2025-03-12",
      "lastUpdated": "2025-03-12",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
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
        "context": 131072,
        "output": 8192
      },
      "cost": {
        "input": 0.09,
        "output": 0.29
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/google.gemma-3-27b-it",
      "digest": "db747214f1489bae652152ff2d5f8ca5dbf043da2c11e3f30adea5142fbfcdd5"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "google.gemma-3-27b-it"
    },
    "apiID": "google.gemma-3-27b-it",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Gemma 3 27B IT",
      "description": "Largest open Gemma 3 instruction model for multilingual text generation and visual understanding",
      "family": "gemma",
      "releaseDate": "2025-03-12",
      "lastUpdated": "2025-03-12",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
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
        "context": 131072,
        "output": 8192
      },
      "cost": {
        "input": 0.23,
        "output": 0.38
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/google.gemma-3-4b-it",
      "digest": "2a7830a8a6d84a14f9cffa67367bff3a66ff2725872fdd417d5c24c3ee0cba47"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "google.gemma-3-4b-it"
    },
    "apiID": "google.gemma-3-4b-it",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Gemma 3 4B IT",
      "description": "Open multimodal Gemma instruction model for efficient text generation and image understanding",
      "family": "gemma",
      "releaseDate": "2025-03-12",
      "lastUpdated": "2025-03-12",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
        "structuredOutput": false,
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
        "context": 131072,
        "output": 4096
      },
      "cost": {
        "input": 0.04,
        "output": 0.08
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/google.gemma-4-26b-a4b",
      "digest": "e2582df150de4363aa080c87a3745aa2a05f5680d67f686558abc2edb728527b"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "google.gemma-4-26b-a4b"
    },
    "apiID": "google.gemma-4-26b-a4b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "Gemma 4 26B A4B IT",
      "description": "Open Gemma instruction model for efficient chat and self-hosted deployments",
      "family": "gemma",
      "releaseDate": "2026-04-02",
      "lastUpdated": "2026-04-02",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 32768
      },
      "cost": {
        "input": 0.13,
        "output": 0.4
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/google.gemma-4-31b",
      "digest": "017e1857ce6d6431ea408aec46015bb01cc3d0b9f306d980c6f3045f4aa1b275"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "google.gemma-4-31b"
    },
    "apiID": "google.gemma-4-31b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "Gemma 4 31B IT",
      "description": "Largest Gemma 4 instruction model for open, self-hosted chat and reasoning",
      "family": "gemma",
      "releaseDate": "2026-04-02",
      "lastUpdated": "2026-04-02",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 32768
      },
      "cost": {
        "input": 0.14,
        "output": 0.4
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/google.gemma-4-e2b",
      "digest": "fdfd1f4b455200426d6d3a4807c21689a59c9f144fb420f2b2b53681020ba72e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "google.gemma-4-e2b"
    },
    "apiID": "google.gemma-4-e2b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "Gemma 4 E2B IT",
      "description": "Open Gemma instruction model for efficient chat and self-hosted deployments",
      "family": "gemma",
      "releaseDate": "2026-04-02",
      "lastUpdated": "2026-04-02",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "audio",
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 8192
      },
      "cost": {
        "input": 0.04,
        "output": 0.08
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "372208033b87852ff4de344ead98c210c63920d4b37062357118052e824eeecd"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "in.anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 4.5 (India)",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.11,
        "cache_write": 1.375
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.anthropic.claude-haiku-5-5",
      "digest": "498d879bf7462d84c476dc40f7451d5135cd0efc76163f2f8b2f2a7d52cf2855"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.anthropic.claude-haiku-5-5"
    },
    "apiID": "in.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (India)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.anthropic.claude-opus-5",
      "digest": "66377383cc61457f2f8ffdb3bd7aa028d8c3e63915770e22fb204d70f71679e5"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.anthropic.claude-opus-5"
    },
    "apiID": "in.anthropic.claude-opus-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5 (India)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.anthropic.claude-sonnet-5",
      "digest": "0da3c26a1eb4eb94b4d56961dfd0f392b5bf9a09858c5d53451b3460101b04f0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.anthropic.claude-sonnet-5"
    },
    "apiID": "in.anthropic.claude-sonnet-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5 (India)",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-30",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.anthropic.claude-sonnet-5-6",
      "digest": "69a9fe61864d640af57eb03112503ac83ffbebffc3811e664d28b6d99ffed1a9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.anthropic.claude-sonnet-5-6"
    },
    "apiID": "in.anthropic.claude-sonnet-5-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.6 (India)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.moonshotai.kimi-k3",
      "digest": "c3613c4d2b6274082881dc761e9fc4530258774459adcff7f7d48c22e53fb652"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.moonshotai.kimi-k3"
    },
    "apiID": "in.moonshotai.kimi-k3",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K3 (India)",
      "description": "Multimodal Kimi model with 1M context and always-on thinking for long-horizon agent work",
      "family": "kimi",
      "releaseDate": "2026-07-16",
      "lastUpdated": "2026-07-16",
      "openWeights": true,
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
        "context": 1048576,
        "output": 128000
      },
      "cost": {
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.moonshotai.kimi-k3.1",
      "digest": "8f0aecf57605318e377f2330fd0ff388fa357042a09e76543a04ca3ab6a6fe4c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.moonshotai.kimi-k3.1"
    },
    "apiID": "in.moonshotai.kimi-k3.1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K3.1 Pro Highspeed (India)",
      "description": "Faster-serving Kimi K3.1 Pro with a 1M-token context window and always-on reasoning",
      "family": "kimi-pro",
      "releaseDate": "2026-10-23",
      "lastUpdated": "2026-10-23",
      "openWeights": true,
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
        "context": 1048576,
        "output": 1048576
      },
      "cost": {
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.openai.gpt-5.6-luna",
      "digest": "4eebc52484fe85ca964202c71f0b0a2e21a3d2536eee5292dd7084f18bb9e063"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.openai.gpt-5.6-luna"
    },
    "apiID": "in.openai.gpt-5.6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Luna (India)",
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
        "input": 0.22,
        "output": 1.32,
        "cache_read": 0.022,
        "cache_write": 0.275,
        "tiers": [
          {
            "input": 0.44,
            "output": 1.98,
            "cache_read": 0.044,
            "cache_write": 0.55,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.44,
          "output": 1.98,
          "cache_read": 0.044,
          "cache_write": 0.55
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/in.openai.gpt-5.6-terra",
      "digest": "a5e2480fe24ffe4ac51b9be02cbb2158f51abb6f91dde814ddb8d370bd9f2cbb"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "in.openai.gpt-5.6-terra"
    },
    "apiID": "in.openai.gpt-5.6-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Terra (India)",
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
        "input": 2.2,
        "output": 13.2,
        "cache_read": 0.22,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 19.8,
            "cache_read": 0.44,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 19.8,
          "cache_read": 0.44,
          "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.amazon.nova-2-lite-v1:0",
      "digest": "57ab847550b883895c4d3e07d95f54455caceba873ab2500e267f65f92d486fb"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.amazon.nova-2-lite-v1:0"
    },
    "apiID": "jp.amazon.nova-2-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova 2 Lite (JP)",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "nova-lite",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 65535
      },
      "cost": {
        "input": 0.396,
        "output": 3.311,
        "cache_read": 0.099,
        "cache_write": 0.396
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
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "f10783bc3b29c6cdcdbade2fa5354e9b4961f99d608d2699aea02f8affbd4a4a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "jp.anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 4.5 (JP)",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.11,
        "cache_write": 1.375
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-haiku-5-5",
      "digest": "c48834511836bb102f75f546ec4b64ecfff3edee48b63231cf540965eb255e95"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-haiku-5-5"
    },
    "apiID": "jp.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (JP)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-opus-4-7",
      "digest": "7c80c4d1185ba65731e8bd28ccc45686b64adc93239bef0253c1c6df76b3ff88"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-opus-4-7"
    },
    "apiID": "jp.anthropic.claude-opus-4-7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.7 (JP)",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-opus-4-8",
      "digest": "194ea49d6bd0752ef42a4ffa376b7118e8eec371237b00f7eb12cb66be8d70c4"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-opus-4-8"
    },
    "apiID": "jp.anthropic.claude-opus-4-8",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.8 (JP)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-opus-5-5",
      "digest": "06f0c25af54a322372620af5eed855d1f2421e9d6c6e920408c1edde062c0176"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-opus-5-5"
    },
    "apiID": "jp.anthropic.claude-opus-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.5 (JP)",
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
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-sonnet-4-5-20250929-v1:0",
      "digest": "8b116924cbd6a3d25cc68c3e5995f61e9bb106ed84726aa1030081b38bc08ad2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-sonnet-4-5-20250929-v1:0"
    },
    "apiID": "jp.anthropic.claude-sonnet-4-5-20250929-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.5 (JP)",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-09-29",
      "lastUpdated": "2025-09-29",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-sonnet-4-6",
      "digest": "d1cbdb4450dfa1aa539d5a68872d5c8a718d366a5f3bd06e6d3553935dd8a4ce"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-sonnet-4-6"
    },
    "apiID": "jp.anthropic.claude-sonnet-4-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.6 (JP)",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/jp.anthropic.claude-sonnet-5-5",
      "digest": "a86d927b68739c279638310c707117b2eef6080c6cc032303b6be039f48cccea"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "jp.anthropic.claude-sonnet-5-5"
    },
    "apiID": "jp.anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.5 (JP)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/meta.llama3-1-70b-instruct-v1:0",
      "digest": "fddfb25d6404e8149498903790f337ef020a1fd377039cc80a26ecd08daaef21"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "meta.llama3-1-70b-instruct-v1:0"
    },
    "apiID": "meta.llama3-1-70b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 3.1 70B Instruct",
      "description": "Open Llama instruction model for multilingual chat, reasoning, and coding",
      "family": "llama",
      "releaseDate": "2024-07-23",
      "lastUpdated": "2024-07-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 4096
      },
      "cost": {
        "input": 0.72,
        "output": 0.72
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/meta.llama3-1-8b-instruct-v1:0",
      "digest": "e899fbb0deab3147b85bcb44a8539ae7c577ffd437140e3b7160a7e1eea326c8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "meta.llama3-1-8b-instruct-v1:0"
    },
    "apiID": "meta.llama3-1-8b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 3.1 8B Instruct",
      "description": "Compact open Llama model for lightweight chat, drafting, and self-hosting",
      "family": "llama",
      "releaseDate": "2024-07-23",
      "lastUpdated": "2024-07-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 4096
      },
      "cost": {
        "input": 0.22,
        "output": 0.22
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/meta.llama3-3-70b-instruct-v1:0",
      "digest": "f172adb9d372bebdfb39e6d40149ef99e1bb2b9913f2665a837dc810863061ff"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "meta.llama3-3-70b-instruct-v1:0"
    },
    "apiID": "meta.llama3-3-70b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 3.3 70B Instruct",
      "description": "Popular open Llama workhorse for multilingual chat, coding, and self-hosting",
      "family": "llama",
      "releaseDate": "2024-12-06",
      "lastUpdated": "2024-12-06",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 4096
      },
      "cost": {
        "input": 0.72,
        "output": 0.72
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/meta.llama4-maverick-17b-instruct-v1:0",
      "digest": "d014d3db8322e9eeaa014dcab85c01b29e3d416674e7a3dfb6d103278d8977ce"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "meta.llama4-maverick-17b-instruct-v1:0"
    },
    "apiID": "meta.llama4-maverick-17b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 4 Maverick 17B Instruct",
      "description": "Open multimodal Llama for strong reasoning with efficient everyday serving",
      "family": "llama",
      "releaseDate": "2025-04-05",
      "lastUpdated": "2025-04-05",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 1000000,
        "output": 8192
      },
      "cost": {
        "input": 0.24,
        "output": 0.97
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/meta.llama4-scout-17b-instruct-v1:0",
      "digest": "3449736cd4cd4c8fb3a34c4421634e8a3f427bf10216477c3b3c729cd0eb25f2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "meta.llama4-scout-17b-instruct-v1:0"
    },
    "apiID": "meta.llama4-scout-17b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 4 Scout 17B Instruct",
      "description": "Open Llama with long-context vision for efficient multimodal agents",
      "family": "llama",
      "releaseDate": "2025-04-05",
      "lastUpdated": "2025-04-05",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 10000000,
        "output": 8192
      },
      "cost": {
        "input": 0.17,
        "output": 0.66
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/minimax.minimax-m2",
      "digest": "8fdd132fe3e77a64dceeb1bc2d6f666cfe094c306fbb88391b8056aa2d640fd9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "minimax.minimax-m2"
    },
    "apiID": "minimax.minimax-m2",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "MiniMax-M2",
      "description": "Efficient open MiniMax model built for coding agents and tool-heavy workflows",
      "family": "minimax-m",
      "releaseDate": "2025-10-27",
      "lastUpdated": "2025-10-27",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204608,
        "output": 128000
      },
      "cost": {
        "input": 0.3,
        "output": 1.2
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/minimax.minimax-m2.1",
      "digest": "2c47570bc65ab95c74e387d1e5a9b17a415256a320ecfafd536b1a8f940acce0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "minimax.minimax-m2.1"
    },
    "apiID": "minimax.minimax-m2.1",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "MiniMax-M2.1",
      "description": "Earlier MiniMax agent model for practical coding and productivity tasks",
      "family": "minimax-m",
      "releaseDate": "2025-12-23",
      "lastUpdated": "2025-12-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 196608,
        "output": 131072
      },
      "cost": {
        "input": 0.3,
        "output": 1.2
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/minimax.minimax-m2.5",
      "digest": "5ebb00dad50b125ee24164f11914ca8ed6cc4efd2054ab5c256aeb375447b001"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "minimax.minimax-m2.5"
    },
    "apiID": "minimax.minimax-m2.5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "MiniMax-M2.5",
      "description": "Prior MiniMax coding model for agent workflows, office edits, and automation",
      "family": "minimax-m",
      "releaseDate": "2026-02-12",
      "lastUpdated": "2026-03-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 196608,
        "output": 98304
      },
      "cost": {
        "input": 0.3,
        "output": 1.2
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.devstral-2-123b",
      "digest": "f5bfb5697b220ab52298c5315fd60b3d184d173d4f37227bbb746e69a23789a2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.devstral-2-123b"
    },
    "apiID": "mistral.devstral-2-123b",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Devstral 2 123B",
      "description": "Mistral's coding-agent model for repository work, terminal tasks, and software fixes",
      "family": "devstral",
      "releaseDate": "2025-12-09",
      "lastUpdated": "2025-12-09",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 8192
      },
      "cost": {
        "input": 0.4,
        "output": 2
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.magistral-small-2509",
      "digest": "a77862276e067b32eabfa1a2ce68abb1a65539d7327c6c16c7a0a475ccfe0daf"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.magistral-small-2509"
    },
    "apiID": "mistral.magistral-small-2509",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Magistral Small 1.2",
      "description": "Open multimodal reasoning model for transparent analysis of text and images",
      "family": "magistral-small",
      "releaseDate": "2025-09-18",
      "lastUpdated": "2025-09-18",
      "openWeights": true,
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
        "context": 128000,
        "output": 40000
      },
      "cost": {
        "input": 0.5,
        "output": 1.5
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.ministral-3-14b-instruct",
      "digest": "ce2526fc9de5611938f4ea975f385657d1ac3cadea195f41b8e9c0fb7933108f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.ministral-3-14b-instruct"
    },
    "apiID": "mistral.ministral-3-14b-instruct",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Ministral 14B 3.0",
      "description": "Open vision-language model for efficient local deployment, instruction following, and tool use",
      "family": "ministral",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": true,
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
        "output": 4096
      },
      "cost": {
        "input": 0.2,
        "output": 0.2
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.ministral-3-3b-instruct",
      "digest": "39d741fe2c7f20053b4e3a55edf005e81d8f366a8070f804dafdf6bd616b79b9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.ministral-3-3b-instruct"
    },
    "apiID": "mistral.ministral-3-3b-instruct",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Ministral 3 3B",
      "description": "Compact open vision-language model for edge deployment, instruction following, and tool use",
      "family": "ministral",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": true,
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
        "context": 256000,
        "output": 8192
      },
      "cost": {
        "input": 0.1,
        "output": 0.1
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.ministral-3-8b-instruct",
      "digest": "84473253521c1f60154fdc497136f39b55b6a625ae6ecae6d44265ac38eea61c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.ministral-3-8b-instruct"
    },
    "apiID": "mistral.ministral-3-8b-instruct",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Ministral 3 8B",
      "description": "Compact open vision-language model for edge deployment, instruction following, and tool use",
      "family": "ministral",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": true,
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
        "output": 4096
      },
      "cost": {
        "input": 0.15,
        "output": 0.15
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.mistral-large-3-675b-instruct",
      "digest": "f2af7a1d19ed8e85e512dc3474da8077eb7f1fc2b2290b44651b2938cc90e154"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.mistral-large-3-675b-instruct"
    },
    "apiID": "mistral.mistral-large-3-675b-instruct",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Mistral Large 3",
      "description": "Mistral's largest general model for enterprise agents, coding, and multilingual reasoning",
      "family": "mistral-large",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": true,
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
        "context": 262144,
        "output": 8192
      },
      "cost": {
        "input": 0.5,
        "output": 1.5
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.pixtral-large-2502-v1:0",
      "digest": "4051630ed8983542dadbf5aed6bbce494e83e791ab4cf6e8ed42d3cd0451c118"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.pixtral-large-2502-v1:0"
    },
    "apiID": "mistral.pixtral-large-2502-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Pixtral Large (25.02)",
      "description": "Mistral vision-language model for image understanding and multimodal chat",
      "family": "pixtral-large",
      "releaseDate": "2025-04-08",
      "lastUpdated": "2025-04-08",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 131072,
        "output": 131072
      },
      "cost": {
        "input": 2,
        "output": 6
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.voxtral-mini-3b-2507",
      "digest": "f7a3e25c07a5538ffabc512215e3af5ed2fd2868e46a77482bc767b9876eb87e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.voxtral-mini-3b-2507"
    },
    "apiID": "mistral.voxtral-mini-3b-2507",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Voxtral Mini 3B 2507",
      "description": "Open audio-language model for speech transcription, audio understanding, and voice-driven tool use",
      "family": "voxtral-mini",
      "releaseDate": "2025-07-15",
      "lastUpdated": "2025-07-15",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "audio"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 32768,
        "output": 4096
      },
      "cost": {
        "input": 0.04,
        "output": 0.04
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/mistral.voxtral-small-24b-2507",
      "digest": "01137f2e75e1f73b6d3c3cb300a69cfeaa588ad0bc5d3320b109bfcac7e347d3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "mistral.voxtral-small-24b-2507"
    },
    "apiID": "mistral.voxtral-small-24b-2507",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Voxtral Small 24B 2507",
      "description": "Open audio-language model for speech transcription, audio understanding, and voice-driven tool use",
      "family": "voxtral-small",
      "releaseDate": "2025-07-15",
      "lastUpdated": "2025-07-15",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "audio"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 32768,
        "output": 8192
      },
      "cost": {
        "input": 0.1,
        "output": 0.3
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/moonshot.kimi-k2-thinking",
      "digest": "d64cabc3a25935b85dc94b300cbb03a2fda4415b11e60b404620b601dbb99923"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "moonshot.kimi-k2-thinking"
    },
    "apiID": "moonshot.kimi-k2-thinking",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K2 Thinking",
      "description": "Thinking Kimi model for slower research passes, planning, and hard technical questions",
      "family": "kimi",
      "releaseDate": "2025-11-06",
      "lastUpdated": "2025-12-02",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 16000
      },
      "cost": {
        "input": 0.6,
        "output": 2.5
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/moonshotai.kimi-k2.5",
      "digest": "55c293fd4742c9ed348853ec3996d45584b407271d409baf9df5052d75bbd3fa"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "moonshotai.kimi-k2.5"
    },
    "apiID": "moonshotai.kimi-k2.5",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K2.5",
      "description": "Earlier Kimi frontier model for long-context agents, coding, and multimodal work",
      "family": "kimi",
      "releaseDate": "2026-01-27",
      "lastUpdated": "2026-02-06",
      "openWeights": true,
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
        "context": 262144,
        "output": 16384
      },
      "cost": {
        "input": 0.6,
        "output": 3
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/nvidia.nemotron-nano-12b-v2",
      "digest": "61eeb0b6a6ab6669e982015515c2306de7d3be3da0cd29c9f17983e623e9ee79"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "nvidia.nemotron-nano-12b-v2"
    },
    "apiID": "nvidia.nemotron-nano-12b-v2",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "NVIDIA Nemotron Nano 12B v2 VL BF16",
      "description": "Nemotron multimodal model for visual reasoning and agentic AI workflows",
      "family": "nemotron-nano",
      "releaseDate": "2025-10-28",
      "lastUpdated": "2025-10-28",
      "openWeights": true,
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
        "context": 131072,
        "output": 8192
      },
      "cost": {
        "input": 0.2,
        "output": 0.6
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/nvidia.nemotron-nano-3-30b",
      "digest": "017e8a10d94c08ec6694227222ea976d972e21ca4ee34d576e3c81f054d6be96"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "nvidia.nemotron-nano-3-30b"
    },
    "apiID": "nvidia.nemotron-nano-3-30b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "NVIDIA Nemotron Nano 3 30B",
      "description": "Small Nemotron 3 MoE for efficient coding, math, and long-context agents",
      "family": "nemotron-nano",
      "releaseDate": "2025-12-15",
      "lastUpdated": "2025-12-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 8192
      },
      "cost": {
        "input": 0.06,
        "output": 0.24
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/nvidia.nemotron-nano-9b-v2",
      "digest": "b3c55cee3ccd257ddf31ad49f8c39a685366094f91a0ddce118e8015400250d8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "nvidia.nemotron-nano-9b-v2"
    },
    "apiID": "nvidia.nemotron-nano-9b-v2",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "NVIDIA Nemotron Nano 9B v2",
      "description": "Compact Nemotron model for efficient reasoning and deployable AI agents",
      "family": "nemotron-nano",
      "releaseDate": "2025-08-18",
      "lastUpdated": "2025-08-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 8192
      },
      "cost": {
        "input": 0.06,
        "output": 0.23
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/nvidia.nemotron-super-3-120b",
      "digest": "9cf4c91ff47d7c5fb4f80004a805bd54fc45ad29cd947ca33ec48afa42102a4c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "nvidia.nemotron-super-3-120b"
    },
    "apiID": "nvidia.nemotron-super-3-120b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "NVIDIA Nemotron 3 Super 120B A12B",
      "description": "Nemotron middle tier for collaborative agents and high-volume reasoning workloads",
      "family": "nemotron-super",
      "releaseDate": "2026-03-11",
      "lastUpdated": "2026-03-11",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 131072
      },
      "cost": {
        "input": 0.15,
        "output": 0.65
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-5.4",
      "digest": "91f9e9444db4f9900de318a1b0090135315a7f48b161686627a89c0b929585e9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-5.4"
    },
    "apiID": "openai.gpt-5.4",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "GPT-5.4",
      "description": "Agent-ready GPT for coding and computer-use workflows at a lower cost",
      "family": "gpt",
      "releaseDate": "2026-03-05",
      "lastUpdated": "2026-06-01",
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
        "output": 128000
      },
      "cost": {
        "input": 2.75,
        "output": 16.5,
        "cache_read": 0.275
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-5.5",
      "digest": "3a07612869e9429bcedd9d4c529e62918d8ce5a5309571e5c0c008010a8b076d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-5.5"
    },
    "apiID": "openai.gpt-5.5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "GPT-5.5",
      "description": "Default frontier GPT for coding, computer use, research, and knowledge work",
      "family": "gpt",
      "releaseDate": "2026-04-23",
      "lastUpdated": "2026-06-01",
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
        "output": 128000
      },
      "cost": {
        "input": 5.5,
        "output": 33,
        "cache_read": 0.55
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-5.6-luna",
      "digest": "1548655dbb836a33485decf62654ade337c31f83b7cc29ef10aae5419f99e23b"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-5.6-luna"
    },
    "apiID": "openai.gpt-5.6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 0.22,
        "output": 1.32,
        "cache_read": 0.022,
        "cache_write": 0.275,
        "tiers": [
          {
            "input": 0.44,
            "output": 1.98,
            "cache_read": 0.044,
            "cache_write": 0.55,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.44,
          "output": 1.98,
          "cache_read": 0.044,
          "cache_write": 0.55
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-5.6-sol",
      "digest": "75149813dd8d4f421b1d4bfc9350aefb01cd14a237c4676f5224d6849a72f770"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-5.6-sol"
    },
    "apiID": "openai.gpt-5.6-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 5.5,
        "output": 33,
        "cache_read": 0.55,
        "cache_write": 6.875,
        "tiers": [
          {
            "input": 11,
            "output": 49.5,
            "cache_read": 1.1,
            "cache_write": 13.75,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 11,
          "output": 49.5,
          "cache_read": 1.1,
          "cache_write": 13.75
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-5.6-terra",
      "digest": "2f74a547315303342746b72a41619aecd195c961c0b963c999541e5f6f1165b9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-5.6-terra"
    },
    "apiID": "openai.gpt-5.6-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 2.2,
        "output": 13.2,
        "cache_read": 0.22,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 19.8,
            "cache_read": 0.44,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 19.8,
          "cache_read": 0.44,
          "cache_write": 5.5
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6-astra",
      "digest": "32fd6f601ee4eefe3af48a6f7415ef3ec9d6970f498fe11d492a07a470b635a1"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6-astra"
    },
    "apiID": "openai.gpt-6-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 11,
        "output": 55,
        "cache_read": 1.1,
        "cache_write": 13.75,
        "tiers": [
          {
            "input": 22,
            "output": 82.5,
            "cache_read": 2.2,
            "cache_write": 27.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 22,
          "output": 82.5,
          "cache_read": 2.2,
          "cache_write": 27.5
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
        "ultrafast": {
          "cost": {
            "input": 66,
            "output": 330,
            "cache_read": 6.6,
            "cache_write": 82.5
          },
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      },
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6-luna",
      "digest": "a1e2aedb3addb74e8627fb29573409cf9c3c83b68a07ebaedc5cdca2fb6bda39"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6-luna"
    },
    "apiID": "openai.gpt-6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.22,
            "output": 0.825,
            "cache_read": 0.022,
            "cache_write": 0.275,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.22,
          "output": 0.825,
          "cache_read": 0.022,
          "cache_write": 0.275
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6-sol",
      "digest": "1132ba0da28829dcffc3f8a4602fcfe40df34c9da91b6a3ab0327705f4c1a96a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6-sol"
    },
    "apiID": "openai.gpt-6-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 16.5,
            "cache_read": 0.44,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 16.5,
          "cache_read": 0.44,
          "cache_write": 5.5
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6.1-sol",
      "digest": "865e2c87fa4482df37ad5cfb6a9b8b743b96988f53f6d3b0a4a05ae133cf79a8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6.1-sol"
    },
    "apiID": "openai.gpt-6.1-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 16.5,
            "cache_read": 0.22,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 16.5,
          "cache_read": 0.22,
          "cache_write": 5.5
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
        "ultrafast": {
          "cost": {
            "input": 13.2,
            "output": 66,
            "cache_read": 0.66,
            "cache_write": 16.5
          },
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      },
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6.1-terra",
      "digest": "9ff44d1fdd8240ce29fd64b808cd11a336eeaeb34051077d5d2535cfbdd6d3c3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6.1-terra"
    },
    "apiID": "openai.gpt-6.1-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.055,
        "cache_write": 1.375,
        "tiers": [
          {
            "input": 2.2,
            "output": 8.25,
            "cache_read": 0.11,
            "cache_write": 2.75,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 2.2,
          "output": 8.25,
          "cache_read": 0.11,
          "cache_write": 2.75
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6.2-astra",
      "digest": "6d69c9f6a689ef67a37b5d5ed309df3a6f2554659286af4f2af1ef88b181cb7b"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6.2-astra"
    },
    "apiID": "openai.gpt-6.2-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.44,
        "cache_write": 11,
        "tiers": [
          {
            "input": 17.6,
            "output": 66,
            "cache_read": 0.88,
            "cache_write": 22,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 17.6,
          "output": 66,
          "cache_read": 0.88,
          "cache_write": 22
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
        "ultrafast": {
          "provider": {
            "body": {
              "service_tier": "ultrafast"
            }
          }
        }
      },
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6.2-sol",
      "digest": "9facb34c905509301e5f67e1c3616efb324c9e723cd4b9b38783a4fdd9b672ab"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6.2-sol"
    },
    "apiID": "openai.gpt-6.2-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 16.5,
            "cache_read": 0.22,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 16.5,
          "cache_read": 0.22,
          "cache_write": 5.5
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-6.3-astra",
      "digest": "058b36650d40002519a6ed810f3a9c3463104123efc9feed2dbdca2a2e9f649c"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-6.3-astra"
    },
    "apiID": "openai.gpt-6.3-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.44,
        "cache_write": 11,
        "tiers": [
          {
            "input": 17.6,
            "output": 66,
            "cache_read": 0.88,
            "cache_write": 22,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 17.6,
          "output": 66,
          "cache_read": 0.88,
          "cache_write": 22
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-oss-120b",
      "digest": "9b55fb9344e8f520fbe6c1d3087458c7d118a7abd5086cba9e59bbf6f3a0bde4"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-oss-120b"
    },
    "apiID": "openai.gpt-oss-120b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "gpt-oss-120b",
      "description": "Open GPT reasoning model for self-hosted agents and controllable deployments",
      "family": "gpt-oss",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 131072
      },
      "cost": {
        "input": 0.15,
        "output": 0.6
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-oss-120b-1:0",
      "digest": "4d29a72a67240e1135d326f338de8c56d2762a531bfae3c06fc2e35c743be6eb"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-oss-120b-1:0"
    },
    "apiID": "openai.gpt-oss-120b-1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "gpt-oss-120b",
      "description": "Open GPT reasoning model for self-hosted agents and controllable deployments",
      "family": "gpt-oss",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 128000
      },
      "cost": {
        "input": 0.15,
        "output": 0.6
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-oss-20b",
      "digest": "ac637c4237491ce07f2d26670cbbfb77017072a3c8d02b466b8af4123c2bc8ee"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-oss-20b"
    },
    "apiID": "openai.gpt-oss-20b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "gpt-oss-20b",
      "description": "Open GPT reasoning model for self-hosted agents and controllable deployments",
      "family": "gpt-oss",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 131072
      },
      "cost": {
        "input": 0.07,
        "output": 0.3
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-oss-20b-1:0",
      "digest": "24a9ce2a41148bd0b203825cacf6883e17706a4e168d33386b04e1145cb40306"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-oss-20b-1:0"
    },
    "apiID": "openai.gpt-oss-20b-1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "gpt-oss-20b",
      "description": "Open GPT reasoning model for self-hosted agents and controllable deployments",
      "family": "gpt-oss",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 128000
      },
      "cost": {
        "input": 0.07,
        "output": 0.3
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-oss-safeguard-120b",
      "digest": "db379cec2c72c74abc7149024c05338dc3515edf793b18d065cd1c34323ca6b2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-oss-safeguard-120b"
    },
    "apiID": "openai.gpt-oss-safeguard-120b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT OSS Safeguard 120B",
      "description": "Safety model for policy screening, moderation, and risk-aware routing workflows",
      "family": "gpt-oss-safeguard",
      "releaseDate": "2025-10-29",
      "lastUpdated": "2025-10-29",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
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
        "output": 0.6
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/openai.gpt-oss-safeguard-20b",
      "digest": "9fc3feb0ae233bfbab2dcb6efce2bd822d901e8fb40df0fd65a854166cbae007"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "openai.gpt-oss-safeguard-20b"
    },
    "apiID": "openai.gpt-oss-safeguard-20b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT OSS Safeguard 20B",
      "description": "Safety model for policy screening, moderation, and risk-aware routing workflows",
      "family": "gpt-oss-safeguard",
      "releaseDate": "2025-10-29",
      "lastUpdated": "2025-10-29",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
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
        "input": 0.07,
        "output": 0.2
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-235b-a22b-2507-v1:0",
      "digest": "ccb17c34e3358e2f53bdbc3ac128577af9a49432944dd7885c52391330b2c9f7"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-235b-a22b-2507-v1:0"
    },
    "apiID": "qwen.qwen3-235b-a22b-2507-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3 235B-A22B Instruct 2507",
      "description": "Updated large open Qwen3 MoE instruct model for multilingual chat, coding, and tool use",
      "family": "qwen",
      "releaseDate": "2025-07-21",
      "lastUpdated": "2025-09-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 131072
      },
      "cost": {
        "input": 0.22,
        "output": 0.88
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-32b-v1:0",
      "digest": "de9bea2b9572d605ca8e9fb04dc555c18154a26acbe1d96c85554ea021b04b93"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-32b-v1:0"
    },
    "apiID": "qwen.qwen3-32b-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3 32B",
      "description": "Dense open Qwen model for self-hosted chat, reasoning, and coding",
      "family": "qwen",
      "releaseDate": "2025-04-28",
      "lastUpdated": "2025-09-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 32768,
        "output": 16384
      },
      "cost": {
        "input": 0.15,
        "output": 0.6
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-coder-30b-a3b-v1:0",
      "digest": "83eb6da43929fd264dd95a568631c3378e7d52fd1eeac0b9fff0f15be0577f57"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-coder-30b-a3b-v1:0"
    },
    "apiID": "qwen.qwen3-coder-30b-a3b-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3-Coder 30B-A3B Instruct",
      "description": "Smaller Qwen coder for efficient local agents and repo-level fixes",
      "family": "qwen-coder",
      "releaseDate": "2025-07-31",
      "lastUpdated": "2025-09-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 131072
      },
      "cost": {
        "input": 0.15,
        "output": 0.6
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-coder-480b-a35b-v1:0",
      "digest": "08bda0bdc5b96c94b0fa8667a0d5e9cdcc435b615f47c304eba75de9f3904cd6"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-coder-480b-a35b-v1:0"
    },
    "apiID": "qwen.qwen3-coder-480b-a35b-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3-Coder 480B-A35B Instruct",
      "description": "Open Qwen coding heavyweight for repository reasoning and agentic engineering",
      "family": "qwen-coder",
      "releaseDate": "2025-07-23",
      "lastUpdated": "2025-09-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 65536
      },
      "cost": {
        "input": 0.45,
        "output": 1.8
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-coder-next",
      "digest": "e1ca87b4d1522256c80007edec14ddb32c03ce68164102fc0b30c0f2515d4b3e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-coder-next"
    },
    "apiID": "qwen.qwen3-coder-next",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3 Coder Next",
      "description": "Open-weight Qwen coding model for agents, repository edits, and multi-turn tool use",
      "family": "qwen-coder",
      "releaseDate": "2026-02-03",
      "lastUpdated": "2026-02-06",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 65536
      },
      "cost": {
        "input": 0.5,
        "output": 1.2
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-next-80b-a3b",
      "digest": "6af0d5f1bced01dca698eae54ab6ca3429bb190dc7584550d627ff13c9d1322e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-next-80b-a3b"
    },
    "apiID": "qwen.qwen3-next-80b-a3b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3-Next 80B-A3B Instruct",
      "description": "Qwen instruction model for multilingual chat, reasoning, and tool use",
      "family": "qwen",
      "releaseDate": "2025-09-11",
      "lastUpdated": "2025-11-25",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 262000
      },
      "cost": {
        "input": 0.15,
        "output": 1.2
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/qwen.qwen3-vl-235b-a22b",
      "digest": "750c3c0245576d8a23841e464433a217fe0fccb35d519721dff21ed775cb1f70"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "qwen.qwen3-vl-235b-a22b"
    },
    "apiID": "qwen.qwen3-vl-235b-a22b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Qwen3 VL 235B A22B Instruct",
      "description": "Qwen vision-language instruct model for visual reasoning, documents, and agent tasks",
      "family": "qwen-vl",
      "releaseDate": "2025-09-23",
      "lastUpdated": "2025-11-25",
      "openWeights": true,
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
        "context": 262144,
        "output": 262000
      },
      "cost": {
        "input": 0.53,
        "output": 2.66
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us-gov.openai.gpt-oss-120b-1:0",
      "digest": "6c7ab62e6bbcdaeb500200fd555cc851cc6bed5431cd9eb9621bc64909d0dfe6"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us-gov.openai.gpt-oss-120b-1:0"
    },
    "apiID": "us-gov.openai.gpt-oss-120b-1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "gpt-oss-120b (GovCloud)",
      "description": "Open GPT reasoning model for self-hosted agents and controllable deployments",
      "family": "gpt-oss",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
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
        "input": 0.18,
        "output": 0.72
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us-gov.openai.gpt-oss-20b-1:0",
      "digest": "aac3a51595e186f94d875bc1010c19e07c26b0f63422ecb43625fbb9ea240845"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us-gov.openai.gpt-oss-20b-1:0"
    },
    "apiID": "us-gov.openai.gpt-oss-20b-1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "gpt-oss-20b (GovCloud)",
      "description": "Open GPT reasoning model for self-hosted agents and controllable deployments",
      "family": "gpt-oss",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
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
        "input": 0.084,
        "output": 0.36
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.amazon.ergo-1.0",
      "digest": "0ee2bb13eca294ace6d904c2a8b1057e06bcaebedda7c58f14e1065a15f4e656"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.amazon.ergo-1.0"
    },
    "apiID": "us.amazon.ergo-1.0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Ergo 1.0 (US)",
      "description": "Open-weights agentic reasoning model for software engineering and long-running professional work",
      "family": "ergo",
      "releaseDate": "2026-12-01",
      "lastUpdated": "2026-12-01",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 1.1,
        "output": 3.3,
        "cache_read": 0.033,
        "cache_write": 1.375
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.amazon.nova-2-lite-v1:0",
      "digest": "e8370200deee25cd08807907773aec50d5f56b76934607a14bf75bb84a73ebdf"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.amazon.nova-2-lite-v1:0"
    },
    "apiID": "us.amazon.nova-2-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova 2 Lite (US)",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "nova-lite",
      "releaseDate": "2025-12-02",
      "lastUpdated": "2025-12-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 65535
      },
      "cost": {
        "input": 0.33,
        "output": 2.75,
        "cache_read": 0.0825,
        "cache_write": 0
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
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.amazon.nova-lite-v1:0",
      "digest": "6bdfeb426713a0fce4e10b38cd0b3409fed9997a8b8ae4f9a98f18612154ef1e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.amazon.nova-lite-v1:0"
    },
    "apiID": "us.amazon.nova-lite-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Lite (US)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-lite",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.06,
        "output": 0.24,
        "cache_read": 0.015,
        "cache_write": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.amazon.nova-micro-v1:0",
      "digest": "8b9cde2952d816533466f4db48add1cc6d64996619aa696137602def51be9f23"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.amazon.nova-micro-v1:0"
    },
    "apiID": "us.amazon.nova-micro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Micro (US)",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "nova-micro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 10000
      },
      "cost": {
        "input": 0.035,
        "output": 0.14,
        "cache_read": 0.00875,
        "cache_write": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.amazon.nova-pro-v1:0",
      "digest": "06bcb3b35d842e8586924d67cc24eab6a5ccf2d81bbe378c833761b837fdb1ab"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.amazon.nova-pro-v1:0"
    },
    "apiID": "us.amazon.nova-pro-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Nova Pro (US)",
      "description": "Flagship model for demanding analysis, coding, and production agent workflows",
      "family": "nova-pro",
      "releaseDate": "2024-12-03",
      "lastUpdated": "2024-12-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 300000,
        "output": 10000
      },
      "cost": {
        "input": 0.8,
        "output": 3.2,
        "cache_read": 0.2,
        "cache_write": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-fable-5",
      "digest": "e5af05d01233c33e8904294d274db9eb83de179d40f3b613f282db5a64822c62"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-fable-5"
    },
    "apiID": "us.anthropic.claude-fable-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5 (US)",
      "description": "Claude model for creative writing, analysis, and controlled agent workflows",
      "family": "claude-fable",
      "releaseDate": "2026-06-09",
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
        "input": 11,
        "output": 55,
        "cache_read": 1.1,
        "cache_write": 13.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-fable-5-1",
      "digest": "147b788457b0ff238e35c7b85d7b1a69a380745fc6332aef37f1fd12dc75cb98"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-fable-5-1"
    },
    "apiID": "us.anthropic.claude-fable-5-1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5.1 (US)",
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
        "input": 11,
        "output": 55,
        "cache_read": 0.275,
        "cache_write": 13.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-fable-5-2",
      "digest": "7cf8dfa26ebc6b3aabe49aedfc5d718a4d04835a3a8b2a90acf5872843ecb8ab"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-fable-5-2"
    },
    "apiID": "us.anthropic.claude-fable-5-2",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Fable 5.2 (US)",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.22,
        "cache_write": 11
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-haiku-4-5-20251001-v1:0",
      "digest": "4899fe27bc8a00ce5b096804180007048684dab812a78e1aa5dc310a2081dfff"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-haiku-4-5-20251001-v1:0"
    },
    "apiID": "us.anthropic.claude-haiku-4-5-20251001-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 4.5 (US)",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.11,
        "cache_write": 1.375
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-haiku-5-5",
      "digest": "9d4c17e875c560120885ab3ab2a176a2f4098c87a745ed0f8a848b93136d55d1"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-haiku-5-5"
    },
    "apiID": "us.anthropic.claude-haiku-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Haiku 5.5 (US)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.55,
            "output": 2.75,
            "cache_read": 0.055,
            "cache_write": 0.6875,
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-4-1-20250805-v1:0",
      "digest": "9645747f65932763e8ba98f03cc4e3871530e0a486eed7ce4fdc392a3d63ac52"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-4-1-20250805-v1:0"
    },
    "apiID": "us.anthropic.claude-opus-4-1-20250805-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.1 (US)",
      "description": "Flagship Claude model for deep reasoning, coding, and long-horizon agents",
      "family": "claude-opus",
      "releaseDate": "2025-08-05",
      "lastUpdated": "2025-08-05",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 32000
      },
      "cost": {
        "input": 15,
        "output": 75,
        "cache_read": 1.5,
        "cache_write": 18.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-4-5-20251101-v1:0",
      "digest": "ba0fd1af0935fa6052810d93df4f3ade86c7d83d037a8740988a3f6abb3440cd"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-4-5-20251101-v1:0"
    },
    "apiID": "us.anthropic.claude-opus-4-5-20251101-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.5 (US)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-4-6-v1",
      "digest": "0dd7a94cc9d4941cb66caa786d738bc16757886d76e8d00e18ecf258e91f43a8"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-4-6-v1"
    },
    "apiID": "us.anthropic.claude-opus-4-6-v1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.6 (US)",
      "description": "High-end Claude for difficult coding, planning, and slower expert reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-02-05",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-4-7",
      "digest": "17f313442caba885e843b6eb1344c4a3d965039bbc7e9bd419ad22afb064325e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-4-7"
    },
    "apiID": "us.anthropic.claude-opus-4-7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.7 (US)",
      "description": "Stronger Opus tier for advanced software work and high-stakes reasoning",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-4-8",
      "digest": "615f3dcc902b12a769fbfbb4e884c34e79116ed5229753a776b6064c0bc32545"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-4-8"
    },
    "apiID": "us.anthropic.claude-opus-4-8",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 4.8 (US)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-5",
      "digest": "7bdf90dbe83b2ba0e61d134726fccdaac7c2d54c39845bd8bc9009e871aebfdd"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-5"
    },
    "apiID": "us.anthropic.claude-opus-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5 (US)",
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
        "input": 5.5,
        "output": 27.5,
        "cache_read": 0.55,
        "cache_write": 6.875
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-5-5",
      "digest": "6786d04bddb285534b15ad8a1ef1f1a1ad483fda9f65915b9e9261f8c2b4271d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-5-5"
    },
    "apiID": "us.anthropic.claude-opus-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.5 (US)",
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
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-opus-5-6",
      "digest": "fd63d2856c72f4274c1e6dd87795acb5949eea763555d9ff9d3fcf01f8c92130"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-opus-5-6"
    },
    "apiID": "us.anthropic.claude-opus-5-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Opus 5.6 (US)",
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
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-sonnet-4-5-20250929-v1:0",
      "digest": "597570baf18b6d10510d19c2ec2d512950f56cbfea1d869c07d47ce40005d4a2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-sonnet-4-5-20250929-v1:0"
    },
    "apiID": "us.anthropic.claude-sonnet-4-5-20250929-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.5 (US)",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-09-29",
      "lastUpdated": "2025-09-29",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-sonnet-4-6",
      "digest": "391015b88b083aebba34c80db1b8dc20f34fdb9e6e954b7a7d4764a8a093ef1a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-sonnet-4-6"
    },
    "apiID": "us.anthropic.claude-sonnet-4-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 4.6 (US)",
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
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-sonnet-5",
      "digest": "5bde8aa3e90629ff8e91153d45fae8a84b68c84222722cc8c01af6492fd16895"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-sonnet-5"
    },
    "apiID": "us.anthropic.claude-sonnet-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5 (US)",
      "description": "Everyday Claude agent model for coding, planning, browsing, and general work",
      "family": "claude-sonnet",
      "releaseDate": "2026-06-30",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-sonnet-5-5",
      "digest": "1680597670e8e724ff5334e6463b07698788a733bcc2b8d2719c61657d917bc0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-sonnet-5-5"
    },
    "apiID": "us.anthropic.claude-sonnet-5-5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.5 (US)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.anthropic.claude-sonnet-5-6",
      "digest": "84ddcc95e684c3e4d54a6318593f922cbf3915b0c527f3259418c0514373dfa7"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.anthropic.claude-sonnet-5-6"
    },
    "apiID": "us.anthropic.claude-sonnet-5-6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Claude Sonnet 5.6 (US)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.deepseek.r1-v1:0",
      "digest": "ebaeb99fb1231b02f20f9a465b3d7f2f381a7c8810eacf4229880397d501a07e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.deepseek.r1-v1:0"
    },
    "apiID": "us.deepseek.r1-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "DeepSeek-R1 (US)",
      "description": "Classic open reasoning model for transparent math, coding, and deliberate problem solving",
      "family": "deepseek-r",
      "releaseDate": "2025-01-20",
      "lastUpdated": "2025-05-29",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": false,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 32768
      },
      "cost": {
        "input": 1.35,
        "output": 5.4
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.meta.llama3-1-70b-instruct-v1:0",
      "digest": "410ad45dceaac178fb1a84894ac43e753f6b172521b9336e0662156e448c598e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.meta.llama3-1-70b-instruct-v1:0"
    },
    "apiID": "us.meta.llama3-1-70b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 3.1 70B Instruct (US)",
      "description": "Open Llama instruction model for multilingual chat, reasoning, and coding",
      "family": "llama",
      "releaseDate": "2024-07-23",
      "lastUpdated": "2024-07-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 4096
      },
      "cost": {
        "input": 0.72,
        "output": 0.72
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.meta.llama3-1-8b-instruct-v1:0",
      "digest": "4915d8281ff01bad4aa2f6fb767d68103d0121ddb256776c912a7e7915589e0e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.meta.llama3-1-8b-instruct-v1:0"
    },
    "apiID": "us.meta.llama3-1-8b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 3.1 8B Instruct (US)",
      "description": "Compact open Llama model for lightweight chat, drafting, and self-hosting",
      "family": "llama",
      "releaseDate": "2024-07-23",
      "lastUpdated": "2024-07-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 4096
      },
      "cost": {
        "input": 0.22,
        "output": 0.22
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.meta.llama3-3-70b-instruct-v1:0",
      "digest": "c31c9748333f6c582e0ba32b7dffcb92fe7c6c0eb1a4b40ee9c0b79ed70cda8e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.meta.llama3-3-70b-instruct-v1:0"
    },
    "apiID": "us.meta.llama3-3-70b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 3.3 70B Instruct (US)",
      "description": "Popular open Llama workhorse for multilingual chat, coding, and self-hosting",
      "family": "llama",
      "releaseDate": "2024-12-06",
      "lastUpdated": "2024-12-06",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 128000,
        "output": 4096
      },
      "cost": {
        "input": 0.72,
        "output": 0.72
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.meta.llama4-maverick-17b-instruct-v1:0",
      "digest": "ece858489901d5483231922973e2b5ba297ae866b729d84041c51a48b0a1cec9"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.meta.llama4-maverick-17b-instruct-v1:0"
    },
    "apiID": "us.meta.llama4-maverick-17b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 4 Maverick 17B Instruct (US)",
      "description": "Open multimodal Llama for strong reasoning with efficient everyday serving",
      "family": "llama",
      "releaseDate": "2025-04-05",
      "lastUpdated": "2025-04-05",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 1000000,
        "output": 8192
      },
      "cost": {
        "input": 0.24,
        "output": 0.97
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.meta.llama4-scout-17b-instruct-v1:0",
      "digest": "3ca1b1bf818942b1ec121d3cf5e399ed4369bbe480cd1ab86e224bcaddfaa408"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.meta.llama4-scout-17b-instruct-v1:0"
    },
    "apiID": "us.meta.llama4-scout-17b-instruct-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Llama 4 Scout 17B Instruct (US)",
      "description": "Open Llama with long-context vision for efficient multimodal agents",
      "family": "llama",
      "releaseDate": "2025-04-05",
      "lastUpdated": "2025-04-05",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 10000000,
        "output": 8192
      },
      "cost": {
        "input": 0.17,
        "output": 0.66
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.mistral.pixtral-large-2502-v1:0",
      "digest": "e54fed6d002341ab64975f7abd1d45857603e21c9e25b1fc34e9ff92d2008d0f"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.mistral.pixtral-large-2502-v1:0"
    },
    "apiID": "us.mistral.pixtral-large-2502-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Pixtral Large (25.02) (US)",
      "description": "Mistral vision-language model for image understanding and multimodal chat",
      "family": "pixtral-large",
      "releaseDate": "2025-04-08",
      "lastUpdated": "2025-04-08",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": true,
        "structuredOutput": false,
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
        "context": 131072,
        "output": 131072
      },
      "cost": {
        "input": 2,
        "output": 6
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.moonshotai.kimi-k3",
      "digest": "9c5270f17c46a9ff62fb9b3c2f2416b7cbe4f1c9ef97979b84bfe18da53c158d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.moonshotai.kimi-k3"
    },
    "apiID": "us.moonshotai.kimi-k3",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K3 (US)",
      "description": "Multimodal Kimi model with 1M context and always-on thinking for long-horizon agent work",
      "family": "kimi",
      "releaseDate": "2026-07-16",
      "lastUpdated": "2026-07-16",
      "openWeights": true,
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
        "context": 1048576,
        "output": 128000
      },
      "cost": {
        "input": 3.3,
        "output": 16.5,
        "cache_read": 0.33,
        "cache_write": 4.125
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.moonshotai.kimi-k3.1",
      "digest": "c2ab433e4b6a0a9be44fa885aec98d6ad7b71633bd2ccb415716e3b59eb3a915"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.moonshotai.kimi-k3.1"
    },
    "apiID": "us.moonshotai.kimi-k3.1",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Kimi K3.1 Pro Highspeed (US)",
      "description": "Faster-serving Kimi K3.1 Pro with a 1M-token context window and always-on reasoning",
      "family": "kimi-pro",
      "releaseDate": "2026-10-23",
      "lastUpdated": "2026-10-23",
      "openWeights": true,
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
        "context": 1048576,
        "output": 1048576
      },
      "cost": {
        "input": 4.4,
        "output": 22,
        "cache_read": 0.22,
        "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-5.4",
      "digest": "9692394e5e327ba10c6b8209d75964b6b4b20f428eabf9c0d4680d022afbd39e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-5.4"
    },
    "apiID": "us.openai.gpt-5.4",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.4 (US)",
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
        "output": 128000
      },
      "cost": {
        "input": 2.75,
        "output": 16.5,
        "cache_read": 0.275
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-5.5",
      "digest": "a03aae069eec7d7a70d7b04612e726d14d40991be5ff57815b5520a629b4aa79"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-5.5"
    },
    "apiID": "us.openai.gpt-5.5",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.5 (US)",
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
        "output": 128000
      },
      "cost": {
        "input": 5.5,
        "output": 33,
        "cache_read": 0.55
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-5.6-luna",
      "digest": "6e58d0529da0753a7b09bafc69117b2f0cb2f68cb7e57949aa7cd1255d7f6149"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-5.6-luna"
    },
    "apiID": "us.openai.gpt-5.6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Luna (US)",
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
        "input": 0.22,
        "output": 1.32,
        "cache_read": 0.022,
        "cache_write": 0.275,
        "tiers": [
          {
            "input": 0.44,
            "output": 1.98,
            "cache_read": 0.044,
            "cache_write": 0.55,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.44,
          "output": 1.98,
          "cache_read": 0.044,
          "cache_write": 0.55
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-5.6-sol",
      "digest": "1afbe15fc3b09303e4cb145b6cfbe33e8efc77545588cfb4c509092bf89c8406"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-5.6-sol"
    },
    "apiID": "us.openai.gpt-5.6-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Sol (US)",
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
        "input": 5.5,
        "output": 33,
        "cache_read": 0.55,
        "cache_write": 6.875,
        "tiers": [
          {
            "input": 11,
            "output": 49.5,
            "cache_read": 1.1,
            "cache_write": 13.75,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 11,
          "output": 49.5,
          "cache_read": 1.1,
          "cache_write": 13.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-5.6-terra",
      "digest": "ac5731cc992bc4f3b311f0ea7611c070d5635aacfbfa985b771d66232df2468d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-5.6-terra"
    },
    "apiID": "us.openai.gpt-5.6-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-5.6 Terra (US)",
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
        "input": 2.2,
        "output": 13.2,
        "cache_read": 0.22,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 19.8,
            "cache_read": 0.44,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 19.8,
          "cache_read": 0.44,
          "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6-astra",
      "digest": "244cfec47237ae11ba25d80429ca62201a8f0e8aeba3807d87564e9d6d330261"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6-astra"
    },
    "apiID": "us.openai.gpt-6-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6 Astra (US)",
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
        "input": 11,
        "output": 55,
        "cache_read": 1.1,
        "cache_write": 13.75,
        "tiers": [
          {
            "input": 22,
            "output": 82.5,
            "cache_read": 2.2,
            "cache_write": 27.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 22,
          "output": 82.5,
          "cache_read": 2.2,
          "cache_write": 27.5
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
        "ultrafast": {
          "cost": {
            "input": 66,
            "output": 330,
            "cache_read": 6.6,
            "cache_write": 82.5
          },
          "provider": {
            "body": {
              "additionalModelRequestFields": {
                "service_tier": "ultrafast"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6-luna",
      "digest": "a579f10aebb7153ff750f84aee7ae164cafdbdfc690620dfd4d3563a668a60ab"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6-luna"
    },
    "apiID": "us.openai.gpt-6-luna",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6 Luna (US)",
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
        "input": 0.11,
        "output": 0.55,
        "cache_read": 0.011,
        "cache_write": 0.1375,
        "tiers": [
          {
            "input": 0.22,
            "output": 0.825,
            "cache_read": 0.022,
            "cache_write": 0.275,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.22,
          "output": 0.825,
          "cache_read": 0.022,
          "cache_write": 0.275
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6-sol",
      "digest": "fe4f962744ba1c0fb54fe2a50fc69349d4a6e43dbe8506fa7d1133d7cb213882"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6-sol"
    },
    "apiID": "us.openai.gpt-6-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6 Sol (US)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.22,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 16.5,
            "cache_read": 0.44,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 16.5,
          "cache_read": 0.44,
          "cache_write": 5.5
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6.1-sol",
      "digest": "a937d40bd47d5fe1ebdc8b8c017e67dbf0de94ca31e9be8a760b925e44dcd722"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6.1-sol"
    },
    "apiID": "us.openai.gpt-6.1-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.1 Sol (US)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 16.5,
            "cache_read": 0.22,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 16.5,
          "cache_read": 0.22,
          "cache_write": 5.5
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
        "ultrafast": {
          "cost": {
            "input": 13.2,
            "output": 66,
            "cache_read": 0.66,
            "cache_write": 16.5
          },
          "provider": {
            "body": {
              "additionalModelRequestFields": {
                "service_tier": "ultrafast"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6.1-terra",
      "digest": "4d56d92fe702b007f01292081e74aa0e839770c5e2f2c3da109d87b8f1da2856"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6.1-terra"
    },
    "apiID": "us.openai.gpt-6.1-terra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.1 Terra (US)",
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
        "input": 1.1,
        "output": 5.5,
        "cache_read": 0.055,
        "cache_write": 1.375,
        "tiers": [
          {
            "input": 2.2,
            "output": 8.25,
            "cache_read": 0.11,
            "cache_write": 2.75,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 2.2,
          "output": 8.25,
          "cache_read": 0.11,
          "cache_write": 2.75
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
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6.2-astra",
      "digest": "3f0dd6e1a11e1f35659c9d1a7f78f1e4c75fff8bf9036649db0059d6a20f9ae0"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6.2-astra"
    },
    "apiID": "us.openai.gpt-6.2-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.2 Astra (US)",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.44,
        "cache_write": 11,
        "tiers": [
          {
            "input": 17.6,
            "output": 66,
            "cache_read": 0.88,
            "cache_write": 22,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 17.6,
          "output": 66,
          "cache_read": 0.88,
          "cache_write": 22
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
        "ultrafast": {
          "provider": {
            "body": {
              "additionalModelRequestFields": {
                "service_tier": "ultrafast"
              }
            }
          }
        }
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6.2-sol",
      "digest": "5324f6f237c32626d6410ad67225d27174bc6e703b4c1b244d740943916fe7ea"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6.2-sol"
    },
    "apiID": "us.openai.gpt-6.2-sol",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.2 Sol (US)",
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
        "input": 2.2,
        "output": 11,
        "cache_read": 0.11,
        "cache_write": 2.75,
        "tiers": [
          {
            "input": 4.4,
            "output": 16.5,
            "cache_read": 0.22,
            "cache_write": 5.5,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 4.4,
          "output": 16.5,
          "cache_read": 0.22,
          "cache_write": 5.5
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.openai.gpt-6.3-astra",
      "digest": "4a47fd1aaaf66fadc59e43e942276a68c2692521fe1bee8e0d0d6e52a6ba6b05"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.openai.gpt-6.3-astra"
    },
    "apiID": "us.openai.gpt-6.3-astra",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GPT-6.3 Astra (US)",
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
        "input": 8.8,
        "output": 44,
        "cache_read": 0.44,
        "cache_write": 11,
        "tiers": [
          {
            "input": 17.6,
            "output": 66,
            "cache_read": 0.88,
            "cache_write": 22,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 17.6,
          "output": 66,
          "cache_read": 0.88,
          "cache_write": 22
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
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.writer.palmyra-x4-v1:0",
      "digest": "37ec0ab5637c11038cb552095ac4f2f46ba12324ea4db64ed14b8bfc80465d2b"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.writer.palmyra-x4-v1:0"
    },
    "apiID": "us.writer.palmyra-x4-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Palmyra X4 (US)",
      "description": "Enterprise language model for workflow automation, coding, data analysis, and tool use",
      "family": "palmyra",
      "releaseDate": "2024-10-09",
      "lastUpdated": "2025-04-28",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 122880,
        "output": 8192
      },
      "cost": {
        "input": 2.5,
        "output": 10
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.writer.palmyra-x5-v1:0",
      "digest": "173f6cd6170e682a5281fad7f3540bd4fe5b27133ba9f25c0398d0c6bfd3669e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.writer.palmyra-x5-v1:0"
    },
    "apiID": "us.writer.palmyra-x5-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Palmyra X5 (US)",
      "description": "Reasoning model for deliberate analysis, multi-step problem solving, and tool use",
      "family": "palmyra",
      "releaseDate": "2025-04-28",
      "lastUpdated": "2025-04-28",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1040000,
        "input": 1040000,
        "output": 8192
      },
      "cost": {
        "input": 0.6,
        "output": 6
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.xai.grok-4.6",
      "digest": "b77a1d399e45478a510bc775bd16a8a17937202b608b88a417dcc2dbadd2fa8d"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.xai.grok-4.6"
    },
    "apiID": "us.xai.grok-4.6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Grok 4.6 (US)",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-08-12",
      "lastUpdated": "2026-08-18",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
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
        "context": 500000,
        "output": 500000
      },
      "cost": {
        "input": 2.2,
        "output": 6.6,
        "cache_read": 0.55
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
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.xai.grok-4.7",
      "digest": "d430110791bb3fe48b7a332966d2d66d0f3e5370ba0fd43f2efa392027693af6"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.xai.grok-4.7"
    },
    "apiID": "us.xai.grok-4.7",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Grok 4.7 (US)",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-09-21",
      "lastUpdated": "2026-09-28",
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
        "context": 524288,
        "output": 524288
      },
      "cost": {
        "input": 2.2,
        "output": 6.6,
        "cache_read": 0.55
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
            "xhigh"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.zai.glm-5.3",
      "digest": "a4139e537d266cfeab9feacdbe31f6d8a82bd7ce6d615ed8a9110c78f80966b6"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.zai.glm-5.3"
    },
    "apiID": "us.zai.glm-5.3",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "GLM-5.3 (US)",
      "description": "Flagship GLM model for long-horizon coding, agents, and complex project delivery",
      "family": "glm",
      "releaseDate": "2026-08-14",
      "lastUpdated": "2026-08-14",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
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
        "input": 1.848,
        "output": 5.808,
        "cache_read": 0.3432,
        "cache_write": 2.31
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
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/us.zai.glm-5.4",
      "digest": "5e4052f3050a93cd7b140f32fcf38e9663aeaa66aabf14861bdc65a92970b7f3"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "us.zai.glm-5.4"
    },
    "apiID": "us.zai.glm-5.4",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "GLM-5.4 (US)",
      "description": "Multimodal GLM flagship model for coding, agents, and complex project delivery",
      "family": "glm",
      "releaseDate": "2026-11-23",
      "lastUpdated": "2026-11-23",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 131072
      },
      "cost": {
        "input": 1.54,
        "output": 4.84,
        "cache_read": 0.286,
        "cache_write": 1.925
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "high",
            "max"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/writer.palmyra-vision-7b",
      "digest": "2ad0618eb563bf35488dd38902f5090d940a7cbe1fa4ead664f10ca7e9b2558b"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "writer.palmyra-vision-7b"
    },
    "apiID": "writer.palmyra-vision-7b",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "converse",
    "metadata": {
      "name": "Palmyra Vision 7B",
      "description": "Writer's multimodal model for reading handwriting, charts and documents in images",
      "family": "palmyra-vision",
      "releaseDate": "2026-03-26",
      "lastUpdated": "2026-03-26",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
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
        "context": 4096,
        "output": 4096
      },
      "cost": {
        "input": 0.15,
        "output": 0.6
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/writer.palmyra-x4-v1:0",
      "digest": "1d1dad3eec6270e4570f43a839ce18b560634a966b94c7ca315a306891ab098a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "writer.palmyra-x4-v1:0"
    },
    "apiID": "writer.palmyra-x4-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Palmyra X4",
      "description": "Enterprise language model for workflow automation, coding, data analysis, and tool use",
      "family": "palmyra",
      "releaseDate": "2024-10-09",
      "lastUpdated": "2025-04-28",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 122880,
        "output": 8192
      },
      "cost": {
        "input": 2.5,
        "output": 10
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/writer.palmyra-x5-v1:0",
      "digest": "650a25233e12cb2a9fab65386fc4bd4471ac36a8a55fe2b43054988ff5437623"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "writer.palmyra-x5-v1:0"
    },
    "apiID": "writer.palmyra-x5-v1:0",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "Palmyra X5",
      "description": "Reasoning model for deliberate analysis, multi-step problem solving, and tool use",
      "family": "palmyra",
      "releaseDate": "2025-04-28",
      "lastUpdated": "2025-04-28",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1040000,
        "input": 1040000,
        "output": 8192
      },
      "cost": {
        "input": 0.6,
        "output": 6
      }
    },
    "unsupported": {
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/xai.grok-4.3",
      "digest": "a9c9a6f024911f5e6a55f0f8e225d62fc6a32e42974a74eea158dfa87d1ee8e2"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "xai.grok-4.3"
    },
    "apiID": "xai.grok-4.3",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "Grok 4.3",
      "description": "xAI's Grok for chat, coding, agentic tools, and lower hallucination risk",
      "family": "grok",
      "releaseDate": "2026-04-17",
      "lastUpdated": "2026-06-28",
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
        "context": 1000000,
        "output": 131072
      },
      "cost": {
        "input": 1.25,
        "output": 2.5,
        "cache_read": 0.2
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/xai.grok-4.6",
      "digest": "e906d03531084a5bedcfe4150ebdc301af4bd79275f953444ffaf80163e0da93"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "xai.grok-4.6"
    },
    "apiID": "xai.grok-4.6",
    "format": "bedrock-converse",
    "lifecycle": "active",
    "transport": "mantle-responses",
    "metadata": {
      "name": "Grok 4.6",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-08-12",
      "lastUpdated": "2026-08-18",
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
        "context": 500000,
        "output": 500000
      },
      "cost": {
        "input": 2.2,
        "output": 6.6,
        "cache_read": 0.55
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
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/amazon-bedrock/mantle",
        "api": "https://bedrock-mantle.${AWS_REGION}.api.aws/openai/v1",
        "shape": "responses"
      }
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/zai.glm-4.7",
      "digest": "49f2c2dd0dec1959874bfd8c417bdb83f01e44b288307b810cb18215bd97c19e"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "zai.glm-4.7"
    },
    "apiID": "zai.glm-4.7",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "GLM-4.7",
      "description": "Mature GLM model for dependable coding, reasoning, and structured agent tasks",
      "family": "glm",
      "releaseDate": "2025-12-22",
      "lastUpdated": "2025-12-22",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 202752,
        "output": 131072
      },
      "cost": {
        "input": 0.6,
        "output": 2.2
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/zai.glm-4.7-flash",
      "digest": "4f9e9bb64ee86639630ee8761947e36b531b5991fed4364203ad31bfea0ba23a"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "zai.glm-4.7-flash"
    },
    "apiID": "zai.glm-4.7-flash",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "GLM-4.7-Flash",
      "description": "Budget GLM lane for fast coding help, routing, and everyday automation",
      "family": "glm-flash",
      "releaseDate": "2026-01-19",
      "lastUpdated": "2026-01-19",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 202752,
        "output": 131072
      },
      "cost": {
        "input": 0.07,
        "output": 0.4
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  },
  {
    "source": {
      "provider": "amazon-bedrock",
      "path": "providers/amazon-bedrock/models/zai.glm-5",
      "digest": "b4fc8a255b526c7ba2300dcc245fa1427c5424da98b1d1793caae84c93efb278"
    },
    "local": {
      "provider": "amazon-bedrock",
      "id": "zai.glm-5"
    },
    "apiID": "zai.glm-5",
    "format": "bedrock-converse",
    "lifecycle": "deprecated",
    "transport": "converse",
    "metadata": {
      "name": "GLM-5",
      "description": "General GLM flagship for coding, analysis, and tool-heavy engineering workflows",
      "family": "glm",
      "releaseDate": "2026-02-12",
      "lastUpdated": "2026-03-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 202752,
        "output": 131072
      },
      "cost": {
        "input": 1,
        "output": 3.2
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": true
    }
  }
] as const satisfies ReadonlyArray<GeneratedModel>
