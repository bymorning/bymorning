import type { GeneratedModel } from "../../src/normalized.js"

export const models = [
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/amazon-ergo-1.0",
      "digest": "8b60a0d1c15d6192947790b318c37fc6df5df12c5fa8eef1066890e07df71454"
    },
    "local": {
      "provider": "opencode",
      "id": "amazon-ergo-1.0"
    },
    "apiID": "amazon-ergo-1.0",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Amazon Ergo 1.0",
      "description": "Open-weights agentic reasoning model for software engineering and long-running professional work",
      "family": "ergo",
      "releaseDate": "2026-12-01",
      "lastUpdated": "2026-12-01",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/beam-free",
      "digest": "3fdc73ad5fcbb23f27b0978ef34c48496b436e670bbf61ebda068f5f2654d19c"
    },
    "local": {
      "provider": "opencode",
      "id": "beam-free"
    },
    "apiID": "beam-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Beam Free",
      "description": "Sparse mixture-of-experts reasoning model with 23B active parameters for coding and agentic workflows",
      "family": "beam-free",
      "releaseDate": "2026-10-05",
      "lastUpdated": "2026-10-16",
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
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/big-pickle",
      "digest": "f4f1159d95889cf33b6bc2c644d6dc8016a38687b767c8ca0a8c19dd09122e4c"
    },
    "local": {
      "provider": "opencode",
      "id": "big-pickle"
    },
    "apiID": "big-pickle",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Big Pickle",
      "description": "Reasoning model for deliberate analysis, multi-step problem solving, and tool use",
      "family": "big-pickle",
      "releaseDate": "2025-10-17",
      "lastUpdated": "2025-10-17",
      "openWeights": false,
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
        "context": 200000,
        "input": 160000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0,
        "cache_write": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/cat-jam-free",
      "digest": "2e848909e316e8a04b3ff1e3051de4620c64ac1c76dca367dd43fb54e41988c1"
    },
    "local": {
      "provider": "opencode",
      "id": "cat-jam-free"
    },
    "apiID": "cat-jam-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Cat Jam Free",
      "description": "A text-only reasoning model for coding and agentic workflows, with tool calling and structured JSON outputs.",
      "releaseDate": "2026-10-12",
      "lastUpdated": "2026-10-12",
      "openWeights": false,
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
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-3-5-haiku",
      "digest": "4f94d5fcd450367a9bbcbdb54e8ebd1f2925418fed08cb83634d86a6dece5fae"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-3-5-haiku"
    },
    "apiID": "claude-3-5-haiku",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Claude Haiku 3.5",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "claude-haiku",
      "releaseDate": "2024-10-22",
      "lastUpdated": "2024-10-22",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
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
        "output": 8192
      },
      "cost": {
        "input": 0.8,
        "output": 4,
        "cache_read": 0.08,
        "cache_write": 1
      }
    },
    "unsupported": {
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-fable-5",
      "digest": "5a3c86173777af57f75b5a8afdfcb6fa7c020b83d972aa03561d068fa5a841cb"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-fable-5"
    },
    "apiID": "claude-fable-5",
    "format": "anthropic",
    "lifecycle": "active",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-fable-5-1",
      "digest": "ce2ab183af7b34e3cae7670ba36d51098fa57d801bf51da3ef67aedd445e2a31"
    },
    "local": {
      "provider": "opencode",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-fable-5-2",
      "digest": "0dc8d6799cdd6ba9373d1e326c6435d10198d7a72de6d3d190da076c95237cb0"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-haiku-4-5",
      "digest": "14d44a93756d25513f49861cbe0855ee20357058b44445011bb846771b8ea435"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-haiku-4-5"
    },
    "apiID": "claude-haiku-4-5",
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
          "type": "budget_tokens",
          "min": 1024
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-haiku-5-5",
      "digest": "2f10f675b61bd7a3573b2885740ee26462a4ecbcca0a2d83280ec193b276de5f"
    },
    "local": {
      "provider": "opencode",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-4-1",
      "digest": "967d7a6b7db31e40fa9bddb3b194728d7800cd236336b88afde26b967d16c750"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-opus-4-1"
    },
    "apiID": "claude-opus-4-1",
    "format": "anthropic",
    "lifecycle": "deprecated",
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
          "type": "budget_tokens",
          "min": 1024
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-4-5",
      "digest": "7188633041d48304d9a8ba025410c8a04a03712fc98db134b2b6976537ca295a"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-opus-4-5"
    },
    "apiID": "claude-opus-4-5",
    "format": "anthropic",
    "lifecycle": "active",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-4-6",
      "digest": "baf990ab935bdd6f21b1802be90babc7c8c711157bb8a40daef1f567a947f692"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-opus-4-6"
    },
    "apiID": "claude-opus-4-6",
    "format": "anthropic",
    "lifecycle": "active",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-4-7",
      "digest": "6e034b535e7d5c135b62fa2f3b8a6cfd7f7b9d9ff35d70269de5a64f4eb7c53a"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-opus-4-7"
    },
    "apiID": "claude-opus-4-7",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Opus 4.7",
      "description": "Flagship Claude model for deep reasoning, coding, and long-horizon agents",
      "family": "claude-opus",
      "releaseDate": "2026-04-16",
      "lastUpdated": "2026-04-16",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-4-8",
      "digest": "92e35300e976037ba36f141c42c8e6ddc3befdeb4693ceb809b4d7588bfada26"
    },
    "local": {
      "provider": "opencode",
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
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-5",
      "digest": "8cdcf7974669c9ed34bb5415723935c463b7cdcb1491d17c38230c2b9fd98adf"
    },
    "local": {
      "provider": "opencode",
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
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-5-5",
      "digest": "8678673d2d2a926ca25176ac8e01e002af2ece5edfc356632ef7cdd2bd38de05"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-opus-5-6",
      "digest": "b5380ba25dfa640bd7bae9529a9c913b2c14ef3a3646b2d7a4d947edec711193"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-sonnet-4",
      "digest": "71f3a0eac5c630b5a3187fdb341a73711e4c156ef39a899dc14ff532fb16d869"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-sonnet-4"
    },
    "apiID": "claude-sonnet-4",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Claude Sonnet 4",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2025-05-22",
      "lastUpdated": "2025-05-22",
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
        "context": 1000000,
        "output": 64000
      },
      "cost": {
        "input": 3,
        "output": 15,
        "cache_read": 0.3,
        "cache_write": 3.75,
        "tiers": [
          {
            "input": 6,
            "output": 22.5,
            "cache_read": 0.6,
            "cache_write": 7.5,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 6,
          "output": 22.5,
          "cache_read": 0.6,
          "cache_write": 7.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-sonnet-4-5",
      "digest": "dbbce9f331dc4e288fc5367a866dcec58714b27fbc27b95f971e3f3041c51846"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-sonnet-4-5"
    },
    "apiID": "claude-sonnet-4-5",
    "format": "anthropic",
    "lifecycle": "deprecated",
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
        "output": 64000
      },
      "cost": {
        "input": 3,
        "output": 15,
        "cache_read": 0.3,
        "cache_write": 3.75,
        "tiers": [
          {
            "input": 6,
            "output": 22.5,
            "cache_read": 0.6,
            "cache_write": 7.5,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 6,
          "output": 22.5,
          "cache_read": 0.6,
          "cache_write": 7.5
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ],
      "interleaved": true,
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-sonnet-4-6",
      "digest": "d9fa95b39eefcbc40fca9f6a338d8866736119df96da7af333f56f9d3b0483c5"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-sonnet-4-6"
    },
    "apiID": "claude-sonnet-4-6",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Claude Sonnet 4.6",
      "description": "Balanced Claude model for coding, analysis, agent workflows, and cost control",
      "family": "claude-sonnet",
      "releaseDate": "2026-02-17",
      "lastUpdated": "2026-03-13",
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
      ],
      "interleaved": true,
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-sonnet-5",
      "digest": "a4269b0ba2beca33d5d315d1e62c40e595ddaf98618fec34839d142502d90154"
    },
    "local": {
      "provider": "opencode",
      "id": "claude-sonnet-5"
    },
    "apiID": "claude-sonnet-5",
    "format": "anthropic",
    "lifecycle": "active",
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
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-sonnet-5-5",
      "digest": "1ba4cabad033712a6ae7f0dc378d0ece976ab4c719331e8d82084b9bceba85e8"
    },
    "local": {
      "provider": "opencode",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/claude-sonnet-5-6",
      "digest": "77cbfa2ca17b32260f174bb36f6d6c0473a265f2a8109c6892d3567ff1f2dce1"
    },
    "local": {
      "provider": "opencode",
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/crouton-alpha-free",
      "digest": "d09364c837cc7a08483aedf90b53f06ede94c10dcc533d96a67fc8b2df3e579b"
    },
    "local": {
      "provider": "opencode",
      "id": "crouton-alpha-free"
    },
    "apiID": "crouton-alpha-free",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Crouton Alpha Free",
      "description": "Stealth reasoning model with text, image, video and PDF input and tool use",
      "releaseDate": "2026-11-03",
      "lastUpdated": "2026-11-03",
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
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 270000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4-flash",
      "digest": "38d7fadc8bb499c90c4ece107f9380be39706ebd400f8da07ee90709b6925e14"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4-flash"
    },
    "apiID": "deepseek-v4-flash",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "DeepSeek V4 Flash",
      "description": "Official DeepSeek V4 Flash release with enhanced agentic capabilities and integrated DSpark speculative decoding",
      "family": "deepseek-flash",
      "releaseDate": "2026-07-31",
      "lastUpdated": "2026-07-31",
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
        "output": 384000
      },
      "cost": {
        "input": 0.14,
        "output": 0.28,
        "cache_read": 0.028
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4-flash-free",
      "digest": "be482db3076215899e207824ec1a3bba9e89a92ad9e1db0765d1cb90d67b1177"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4-flash-free"
    },
    "apiID": "deepseek-v4-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "DeepSeek V4 Flash Free",
      "description": "Official DeepSeek V4 Flash release with enhanced agentic capabilities and integrated DSpark speculative decoding",
      "family": "deepseek-flash-free",
      "releaseDate": "2026-07-31",
      "lastUpdated": "2026-07-31",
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
        "context": 200000,
        "output": 128000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4-flash-vision-exp",
      "digest": "5c336c481b9eebe63c0caf3918ab1fb6385e71408002ae6832fd370ec7af6ac0"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4-flash-vision-exp"
    },
    "apiID": "deepseek-v4-flash-vision-exp",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "DeepSeek V4 Flash Vision Exp",
      "description": "Experimental multimodal DeepSeek V4 Flash model for image understanding, coding, and agentic work",
      "family": "deepseek-flash",
      "releaseDate": "2026-08-21",
      "lastUpdated": "2026-09-01",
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
        "context": 1000000,
        "output": 384000
      },
      "cost": {
        "input": 0.14,
        "output": 0.28,
        "cache_read": 0.028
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4-pro",
      "digest": "dc2bd9e220d21317c6a323dee11127bf5738700303e41b859904dfa94ca216ca"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4-pro"
    },
    "apiID": "deepseek-v4-pro",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4 Pro",
      "description": "Open MoE flagship with million-token context for coding and long agent runs",
      "family": "deepseek-pro",
      "releaseDate": "2026-04-24",
      "lastUpdated": "2026-04-24",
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
        "output": 384000
      },
      "cost": {
        "input": 1.74,
        "output": 3.48,
        "cache_read": 0.145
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4.1-flash",
      "digest": "a4c9e07198b71645e4615f9bf4d972ccf59eb22d6eceb92604ac0145b2ccf285"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4.1-flash"
    },
    "apiID": "deepseek-v4.1-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214",
      "description": "December 14 update of DeepSeek V4.1 Flash with improved long-horizon agentic tasks, computer use, and project building",
      "family": "deepseek-flash",
      "releaseDate": "2026-12-14",
      "lastUpdated": "2026-12-14",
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
        "context": 1000000,
        "output": 384000
      },
      "cost": {
        "input": 0.12,
        "output": 0.48,
        "cache_read": 0.0024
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4.1-flash-fast",
      "digest": "3090d41bd6c1f7640f05c02c452964632891a7a175e39f664464b9950daa61ae"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4.1-flash-fast"
    },
    "apiID": "deepseek-v4.1-flash-fast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Fast",
      "description": "December 14 update of DeepSeek V4.1 Flash with improved long-horizon agentic tasks, computer use, and project building",
      "family": "deepseek-flash-fast",
      "releaseDate": "2026-12-15",
      "lastUpdated": "2026-12-15",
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
        "context": 1000000,
        "output": 384000
      },
      "cost": {
        "input": 0.6,
        "output": 2.4,
        "cache_read": 0.012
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4.1-flash-free",
      "digest": "e2efff11f2cde2790b1675e9e701fcef337eab7d0ffb7e5d87867d96b38d05c4"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4.1-flash-free"
    },
    "apiID": "deepseek-v4.1-flash-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Free",
      "description": "December 14 update of DeepSeek V4.1 Flash with improved long-horizon agentic tasks, computer use, and project building",
      "family": "deepseek-flash-free",
      "releaseDate": "2026-12-14",
      "lastUpdated": "2026-12-14",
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
        "context": 200000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/deepseek-v4.1-flash-ultra-fast",
      "digest": "d67d1ab73a1ff9d67fd35e059c8b44a7aef4e0b5336d038d13ef5e249a7a37c6"
    },
    "local": {
      "provider": "opencode",
      "id": "deepseek-v4.1-flash-ultra-fast"
    },
    "apiID": "deepseek-v4.1-flash-ultra-fast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Ultra Fast",
      "description": "December 14 update of DeepSeek V4.1 Flash with improved long-horizon agentic tasks, computer use, and project building",
      "family": "deepseek-flash-ultra-fast",
      "releaseDate": "2026-12-07",
      "lastUpdated": "2026-12-07",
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
        "context": 1000000,
        "output": 384000
      },
      "cost": {
        "input": 1.2,
        "output": 4.8,
        "cache_read": 0.024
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/exo-free",
      "digest": "905cbaca7ea94277b1197e4d2c10702e63e035b78da7f9bd88321ec682858b09"
    },
    "local": {
      "provider": "opencode",
      "id": "exo-free"
    },
    "apiID": "exo-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Exo Free",
      "description": "Free-tier preview reasoning model with text and image input and tool use",
      "releaseDate": "2026-10-06",
      "lastUpdated": "2026-10-06",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/fledge-alpha-free",
      "digest": "fa478fba4528164e41427a205071f5113ee88b0d0504f4bf6b42ba991db9127a"
    },
    "local": {
      "provider": "opencode",
      "id": "fledge-alpha-free"
    },
    "apiID": "fledge-alpha-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Fledge Alpha Free",
      "description": "Free-tier preview reasoning model with text and image input and tool use",
      "releaseDate": "2026-10-01",
      "lastUpdated": "2026-10-01",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0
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
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/flint-40b-free",
      "digest": "af5d97a878bcf0eb633dd904a02d91d11148689a85f0ed6da9f23866c59e9945"
    },
    "local": {
      "provider": "opencode",
      "id": "flint-40b-free"
    },
    "apiID": "flint-40b-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Flint 40B Free",
      "description": "Open-weight mixture-of-experts model with about 2.5B active parameters for local coding agents",
      "family": "flint-free",
      "releaseDate": "2026-10-21",
      "lastUpdated": "2026-10-21",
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
        "output": 65536
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/flint-v1.1-free",
      "digest": "d15f54e039c5ac69a7f6083706eaffb847e4dcc8642e74d305e18ac89251e242"
    },
    "local": {
      "provider": "opencode",
      "id": "flint-v1.1-free"
    },
    "apiID": "flint-v1.1-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Flint 1.1 Free",
      "description": "Recursive's mixture-of-experts coding model, tuned for harness support and tool calling, free for a limited time",
      "family": "flint-free",
      "releaseDate": "2026-12-02",
      "lastUpdated": "2026-12-02",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "output": 262144
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3-flash",
      "digest": "d1402933c4391757393920152e9619ccd6ecc10310b69ab1eacac969ae6c1616"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3-flash"
    },
    "apiID": "gemini-3-flash",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Gemini 3 Flash",
      "description": "Fast Gemini model balancing multimodal reasoning, tool use, and cost",
      "family": "gemini-flash",
      "releaseDate": "2025-12-17",
      "lastUpdated": "2025-12-17",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.5,
        "output": 3,
        "cache_read": 0.05
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3-pro",
      "digest": "8abe9ac9425b575a8529cfed62107a3eef9d1aaf3b1d2287cbc327543c197ed2"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3-pro"
    },
    "apiID": "gemini-3-pro",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Gemini 3 Pro",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "gemini-pro",
      "releaseDate": "2025-11-18",
      "lastUpdated": "2025-11-18",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 2,
        "output": 12,
        "cache_read": 0.2,
        "tiers": [
          {
            "input": 4,
            "output": 18,
            "cache_read": 0.4,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 18,
          "cache_read": 0.4
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "low",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3.1-pro",
      "digest": "ac9964c9733c7e85b61342eb7ef8c67d2e0f9edc673b475015ed6172b869550a"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3.1-pro"
    },
    "apiID": "gemini-3.1-pro",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Gemini 3.1 Pro Preview",
      "description": "Advanced Gemini model for complex reasoning, coding, and multimodal analysis",
      "family": "gemini-pro",
      "releaseDate": "2026-02-19",
      "lastUpdated": "2026-02-19",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 2,
        "output": 12,
        "cache_read": 0.2,
        "tiers": [
          {
            "input": 4,
            "output": 18,
            "cache_read": 0.4,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 18,
          "cache_read": 0.4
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
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3.5-flash",
      "digest": "f0078df82a48535d04ed7589d8d3d38f6d0deebe874a4a6c84273dc28cc6a839"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3.5-flash"
    },
    "apiID": "gemini-3.5-flash",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 3.5 Flash",
      "description": "Fast Gemini model balancing multimodal reasoning, tool use, and cost",
      "family": "gemini-flash",
      "releaseDate": "2026-05-19",
      "lastUpdated": "2026-05-19",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 1.5,
        "output": 9,
        "cache_read": 0.15,
        "input_audio": 1.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3.5-flash-lite",
      "digest": "26566354169060c2b696f9bcc312507c74784670c25039c506e2123a212025ee"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3.5-flash-lite"
    },
    "apiID": "gemini-3.5-flash-lite",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 3.5 Flash Lite",
      "description": "Fast Gemini model balancing multimodal reasoning, tool use, and cost",
      "family": "gemini-flash-lite",
      "releaseDate": "2026-07-21",
      "lastUpdated": "2026-07-21",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.3,
        "output": 2.5,
        "cache_read": 0.03
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3.6-flash",
      "digest": "fbd7ef9af949426d4689f108fb145cbf8f8d92c9f05b1b6f172126902c130252"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3.6-flash"
    },
    "apiID": "gemini-3.6-flash",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 3.6 Flash",
      "description": "Fast Gemini model balancing multimodal reasoning, tool use, and cost",
      "family": "gemini-flash",
      "releaseDate": "2026-07-21",
      "lastUpdated": "2026-07-21",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.75,
        "output": 3.75,
        "cache_read": 0.075,
        "input_audio": 0.75
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3.7-flash",
      "digest": "daa5bd60e920d2389844c16ec432c2f0fab9ef6aaf8a5e07885c1f976cc5eda7"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3.7-flash"
    },
    "apiID": "gemini-3.7-flash",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 3.7 Flash",
      "description": "High-efficiency Gemini model for agentic workflows, coding, and multimodal reasoning",
      "family": "gemini-flash",
      "releaseDate": "2026-08-13",
      "lastUpdated": "2026-08-13",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.75,
        "output": 3.75,
        "cache_read": 0.075,
        "input_audio": 0.75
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
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-3.8-flash",
      "digest": "9ef6f84fcadb6abf95bb053ea295c809eacecd6b82da62706a23c5bc15cfed9f"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-3.8-flash"
    },
    "apiID": "gemini-3.8-flash",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 3.8 Flash",
      "description": "Google's most intelligent Flash model, engineered for long-horizon software engineering, autonomous agents, and complex enterprise workflows",
      "family": "gemini-flash",
      "releaseDate": "2026-09-02",
      "lastUpdated": "2026-09-02",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.75,
        "output": 3.75,
        "cache_read": 0.075,
        "input_audio": 0.75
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
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-4-argon",
      "digest": "7c8d2473140530f37f46b4cb62ce0e2c383991932bec1ee077a00af178360fa6"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-4-argon"
    },
    "apiID": "gemini-4-argon",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 4 Argon",
      "description": "Google's flagship reasoning model for complex software engineering, deep math and science, and long-horizon autonomous agents",
      "family": "gemini",
      "releaseDate": "2026-10-13",
      "lastUpdated": "2026-10-13",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 4,
        "output": 20,
        "cache_read": 0.2,
        "input_audio": 4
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
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-4-carbon",
      "digest": "407c3a5cb2eea639cb11897e549ffc35d86f2a2fc6b58a03e335a1e325e87024"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-4-carbon"
    },
    "apiID": "gemini-4-carbon",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 4 Carbon",
      "description": "Google's most capable reasoning model for complex software engineering, deep math and science, high factual accuracy, and long-horizon autonomous agents",
      "family": "gemini",
      "releaseDate": "2026-11-10",
      "lastUpdated": "2026-11-10",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 4,
        "output": 20,
        "cache_read": 0.2,
        "input_audio": 4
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
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-4-hydrogen",
      "digest": "293a654b9eea48b79623062b3ed5ee6a14b786ac64808cd990d801296da38888"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-4-hydrogen"
    },
    "apiID": "gemini-4-hydrogen",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 4 Hydrogen",
      "description": "Google's Gemini 4 model for everyday coding and agentic workflows, with four thinking levels and a 1M-token context window",
      "family": "gemini",
      "releaseDate": "2026-11-12",
      "lastUpdated": "2026-11-12",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.075,
        "input_audio": 1.5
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
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-4-neon",
      "digest": "5044dfa68d792cd8d63b0d8065425c2e7b29002cb7a144620410cd88e249c781"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-4-neon"
    },
    "apiID": "gemini-4-neon",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 4 Neon",
      "description": "Google's Gemini 4 model for fast, frontier-level coding, knowledge work and science workflows, with four thinking levels and a 1M-token context window",
      "family": "gemini",
      "releaseDate": "2026-11-18",
      "lastUpdated": "2026-11-18",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 3,
        "output": 15,
        "cache_read": 0.15,
        "input_audio": 3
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
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gemini-helium",
      "digest": "26e5bbb9a15e627f60f7d25a511f822a190fd9bd1f67c057f923fd30a63da0ea"
    },
    "local": {
      "provider": "opencode",
      "id": "gemini-helium"
    },
    "apiID": "gemini-helium",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini Helium",
      "description": "Google's fast, efficient Gemini model for high-volume workloads, parallel subagents and everyday coding, with five thinking levels and a 1M-token context window",
      "family": "gemini",
      "releaseDate": "2026-12-18",
      "lastUpdated": "2026-12-18",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.075,
        "input_audio": 1.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/google",
        "api": "https://opencode.ai/inference/google/v1beta"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-4.6",
      "digest": "2d03f2519eb927ff03a766e08dd9deabc27850e5d9b7ca4ed86c47c83f290f7b"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-4.6"
    },
    "apiID": "glm-4.6",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-4.6",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "glm",
      "releaseDate": "2025-09-30",
      "lastUpdated": "2025-09-30",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "output": 2.2,
        "cache_read": 0.1
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-4.7",
      "digest": "19a761e1b0fe4108927c0742303f4b547fdba40081858f4c6b247bc4ae7567dc"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-4.7"
    },
    "apiID": "glm-4.7",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-4.7",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "glm",
      "releaseDate": "2025-12-22",
      "lastUpdated": "2025-12-22",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "output": 2.2,
        "cache_read": 0.1
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-4.7-free",
      "digest": "78078971c763281191e5b3943d48c3b4b1c1864bb97dfa7af6d344e74fa7b6c6"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-4.7-free"
    },
    "apiID": "glm-4.7-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-4.7 Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "glm-free",
      "releaseDate": "2025-12-22",
      "lastUpdated": "2025-12-22",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5",
      "digest": "8f19c49dd09096fc1e834dcbf1401bad62b74fede103640481b5e27712a2ced0"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5"
    },
    "apiID": "glm-5",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-5",
      "description": "Flagship GLM model for hybrid reasoning, coding, and agentic engineering",
      "family": "glm",
      "releaseDate": "2026-02-12",
      "lastUpdated": "2026-02-12",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "output": 3.2,
        "cache_read": 0.2
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5-free",
      "digest": "88695c9fa66cb9f4be9afc55a4cf3e5cc8c96a086b6365947b00883fc3a5ae29"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5-free"
    },
    "apiID": "glm-5-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-5 Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "glm-free",
      "releaseDate": "2026-02-12",
      "lastUpdated": "2026-02-12",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5.1",
      "digest": "35d1c6628e02fed7fbef68f25e78d1c56e3c68c5848c1469293a7186b965c901"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5.1"
    },
    "apiID": "glm-5.1",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-5.1",
      "description": "Flagship GLM model for hybrid reasoning, coding, and agentic engineering",
      "family": "glm",
      "releaseDate": "2026-04-07",
      "lastUpdated": "2026-04-07",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 131072
      },
      "cost": {
        "input": 1.4,
        "output": 4.4,
        "cache_read": 0.26
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5.2",
      "digest": "fc79618b11d24565ff169b5471392e411e52e839d57a447ddc7fbc445bd01e01"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5.2"
    },
    "apiID": "glm-5.2",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-5.2",
      "description": "Open flagship GLM for long-horizon coding agents and million-token context work",
      "family": "glm",
      "releaseDate": "2026-06-16",
      "lastUpdated": "2026-06-16",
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
        "output": 131072
      },
      "cost": {
        "input": 1.4,
        "output": 4.4,
        "cache_read": 0.26
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5.3",
      "digest": "8a8bff3663b660a54656e8c592eea7ed6bd418033f9939de1147b6ae3e039ddb"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5.3"
    },
    "apiID": "glm-5.3",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM-5.3",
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
        "output": 131072
      },
      "cost": {
        "input": 0.56,
        "output": 1.76,
        "cache_read": 0.104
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5.3-fast",
      "digest": "e3823c102ee67fa875d2abe0ee64ae6a56764842f8ed27194724b994615b7e14"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5.3-fast"
    },
    "apiID": "glm-5.3-fast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM-5.3 Fast",
      "description": "Flagship GLM model for long-horizon coding, agents, and complex project delivery",
      "family": "glm",
      "releaseDate": "2026-12-19",
      "lastUpdated": "2026-12-19",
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
        "output": 131072
      },
      "cost": {
        "input": 2.8,
        "output": 8.8,
        "cache_read": 0.52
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5.3-flash",
      "digest": "e6bb2ba5b00810f455e077cdba5d7a5bedb949d9877ba730f99aeb223033d407"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5.3-flash"
    },
    "apiID": "glm-5.3-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM-5.3-Flash",
      "description": "Native multimodal GLM model for efficient coding and long-horizon agent tasks",
      "family": "glm-flash",
      "releaseDate": "2026-08-26",
      "lastUpdated": "2026-08-26",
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
        "input": 0.15,
        "output": 0.5,
        "cache_read": 0.03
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/glm-5.3-flash-free",
      "digest": "3e522ddf2c4d6935cbaf98f1ea6b549a1779630473128d59e413233b973f3aed"
    },
    "local": {
      "provider": "opencode",
      "id": "glm-5.3-flash-free"
    },
    "apiID": "glm-5.3-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "GLM-5.3-Flash Free",
      "description": "Native multimodal GLM model for efficient coding and long-horizon agent tasks",
      "family": "glm-flash-free",
      "releaseDate": "2026-08-26",
      "lastUpdated": "2026-08-26",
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
        "context": 200000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5",
      "digest": "80be7bcd4942d60f989f3e3b72881f71d1ee11cfd24616b5b41143e35831acde"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5"
    },
    "apiID": "gpt-5",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5",
      "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
      "family": "gpt",
      "releaseDate": "2025-08-07",
      "lastUpdated": "2025-08-07",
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
        "input": 1.07,
        "output": 8.5,
        "cache_read": 0.107
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5-codex",
      "digest": "fa98ac941c766da9be0ce403cdac23f720989685f6f4208136c08c4255a6eed6"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5-codex"
    },
    "apiID": "gpt-5-codex",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5 Codex",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex",
      "releaseDate": "2025-09-15",
      "lastUpdated": "2025-09-15",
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
        "input": 1.07,
        "output": 8.5,
        "cache_read": 0.107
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
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5-nano",
      "digest": "6cf68a9698714b00eb87052c905eb1e4f6b0e6d228d698f4d0c81e2eb0ae756f"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5-nano"
    },
    "apiID": "gpt-5-nano",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5 Nano",
      "description": "Compact GPT model for low-latency assistance and high-volume workloads",
      "family": "gpt-nano",
      "releaseDate": "2025-08-07",
      "lastUpdated": "2025-08-07",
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
        "input": 0.05,
        "output": 0.4,
        "cache_read": 0.005
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.1",
      "digest": "0e560207234ec2a4549125151974ee71527cc8a6f865d2296516d7a2e604ee35"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.1"
    },
    "apiID": "gpt-5.1",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.1",
      "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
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
        "input": 1.07,
        "output": 8.5,
        "cache_read": 0.107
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
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.1-codex",
      "digest": "13896a0553a32c7ffd063a7e1843d5a21a6026c46000500ed6543861b875f33e"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.1-codex"
    },
    "apiID": "gpt-5.1-codex",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.1 Codex",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex",
      "releaseDate": "2025-11-13",
      "lastUpdated": "2025-11-13",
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
        "input": 1.07,
        "output": 8.5,
        "cache_read": 0.107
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
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.1-codex-max",
      "digest": "c872c6ce4e4d79d7e8354b6ee5bfecfd83085f0f57f62b969bf7760a15f20ddb"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.1-codex-max"
    },
    "apiID": "gpt-5.1-codex-max",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.1 Codex Max",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex",
      "releaseDate": "2025-11-13",
      "lastUpdated": "2025-11-13",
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
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.1-codex-mini",
      "digest": "1b2c8fcf22f74808fc04a49636a684ab97990b64ff31a833775ac9322dcfa3bd"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.1-codex-mini"
    },
    "apiID": "gpt-5.1-codex-mini",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.1 Codex Mini",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex-mini",
      "releaseDate": "2025-11-13",
      "lastUpdated": "2025-11-13",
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
        "input": 0.25,
        "output": 2,
        "cache_read": 0.025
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
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.2",
      "digest": "f232ba1c9eec24828c6c6df03035e48f1f84c2052227ffcec13e78471eaab0bb"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.2"
    },
    "apiID": "gpt-5.2",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.2",
      "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.2-codex",
      "digest": "8fbce156883e7b26a4b142ed240489956e9271f950493587f3929fdca96cc6cd"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.2-codex"
    },
    "apiID": "gpt-5.2-codex",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.2 Codex",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex",
      "releaseDate": "2025-12-11",
      "lastUpdated": "2025-12-11",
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
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.3-codex",
      "digest": "4d32f9e62fb086380eb1d0e29c56c6e46e75b5f1d9b82cc16a04ba92637fc1c9"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.3-codex"
    },
    "apiID": "gpt-5.3-codex",
    "format": "openai",
    "lifecycle": "active",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.3-codex-spark",
      "digest": "a1821beee7469b982b61b9fa661e87fc5f29ba59e146c89ce31e94d6f0c72817"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.3-codex-spark"
    },
    "apiID": "gpt-5.3-codex-spark",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.3 Codex Spark",
      "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
      "family": "gpt-codex-spark",
      "releaseDate": "2026-02-05",
      "lastUpdated": "2026-02-05",
      "openWeights": false,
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
        "context": 128000,
        "input": 128000,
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
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.4",
      "digest": "e8ef0528438a4f1a37cdf509efec1248cef1830a831cf97673994ee1520c204e"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.4-mini",
      "digest": "75733f5495eb18a59353908afbb96e9042480cef4fd454181eadc26961ad2581"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.4-mini"
    },
    "apiID": "gpt-5.4-mini",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.4 Mini",
      "description": "Compact GPT model for low-latency assistance and high-volume workloads",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.4-nano",
      "digest": "f55423daddf6b689f8729e90aa52b5667879b6b859e27d8071f2f4a24c2d100f"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.4-nano"
    },
    "apiID": "gpt-5.4-nano",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.4 Nano",
      "description": "Compact GPT model for low-latency assistance and high-volume workloads",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.4-pro",
      "digest": "0c5071108d4fc5dd2b422b7b1adb128c1ff78493ddabb07ed93b86ea84e00f77"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.4-pro"
    },
    "apiID": "gpt-5.4-pro",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.4 Pro",
      "description": "Frontier GPT model for professional reasoning, coding, and multimodal work",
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
        "cache_read": 30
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.5",
      "digest": "0ce49482798bfa45b5b92a085d69130100c25d776e3bcf4662601e3c9a206f74"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.5-pro",
      "digest": "83fc315458ea5e48b8bcc2685bd5f6f1dd262b65f70c30f6bf8da2260d8ca101"
    },
    "local": {
      "provider": "opencode",
      "id": "gpt-5.5-pro"
    },
    "apiID": "gpt-5.5-pro",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "GPT-5.5 Pro",
      "description": "Frontier GPT model for professional reasoning, coding, and multimodal work",
      "family": "gpt-pro",
      "releaseDate": "2026-04-23",
      "lastUpdated": "2026-04-23",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": false,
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
        "cache_read": 30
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.6-luna",
      "digest": "eb69fed99b08bd66d3d111aadd28c75a69be6c730b0a3a00f94da1abc8afc28f"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.6-sol",
      "digest": "55e4ab4dfdee888436b166ab3155db62795a7dd7fcb477e1eab31d21e67355b4"
    },
    "local": {
      "provider": "opencode",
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
        "input": 4,
        "output": 20,
        "cache_read": 0.4,
        "cache_write": 5,
        "tiers": [
          {
            "input": 8,
            "output": 30,
            "cache_read": 0.8,
            "cache_write": 10,
            "tier": {
              "type": "context",
              "size": 272000
            }
          }
        ],
        "context_over_200k": {
          "input": 8,
          "output": 30,
          "cache_read": 0.8,
          "cache_write": 10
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
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-5.6-terra",
      "digest": "e9a4902eebf4d5cf248d9ae3155273abfb10feca27e6c69ef46fd76c58ab2d40"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6-astra",
      "digest": "7a2be34c5cafca2b5747b8c51c160ce93791c1a0a62245bb7401ff74ed55eebe"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6-luna",
      "digest": "d795a5aafe22a7695e3e3389ed24d69494a8777b4f087259d0701ef9dac9012b"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6-sol",
      "digest": "71e78a19ed82c21b9d1aa36853ab2067f876300717554db9910abb9d6e26e368"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6.1-sol",
      "digest": "0d96bae93bc8a806ce37fd336fdc38411124c9e52b14d2067f4126b877424bb0"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6.2-astra",
      "digest": "07af3621ce9bf046ee594eb4fa4c8a1f9d857b9cb946e9a478a2d83d69690002"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6.2-sol",
      "digest": "1b1e968e6dd1052c40c555a5170717a58213900b518dead1e1b8bfd8d6b8f5fb"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/gpt-6.3-astra",
      "digest": "72000da2bdbe27895cc2395a739ff7cda3705b64a591622ffedc6b89aa0a86eb"
    },
    "local": {
      "provider": "opencode",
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
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/grok-4.5",
      "digest": "cca242634d53b41564e491e2d0485cb748df8700c2aee585d630897f9f2d542e"
    },
    "local": {
      "provider": "opencode",
      "id": "grok-4.5"
    },
    "apiID": "grok-4.5",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Grok 4.5",
      "description": "xAI's Grok model for chat, coding, agentic tools, and lower hallucination risk",
      "family": "grok",
      "releaseDate": "2026-07-08",
      "lastUpdated": "2026-07-08",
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
        "input": 2,
        "output": 6,
        "cache_read": 0.3,
        "tiers": [
          {
            "input": 4,
            "output": 12,
            "cache_read": 0.6,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 12,
          "cache_read": 0.6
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
            "high"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/grok-4.6",
      "digest": "ecb3f8d2c67bb26cde9dd395d107d64193ff7b069c8b53fbbeb739edfb314d63"
    },
    "local": {
      "provider": "opencode",
      "id": "grok-4.6"
    },
    "apiID": "grok-4.6",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Grok 4.6",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-08-12",
      "lastUpdated": "2026-08-12",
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
        "input": 2,
        "output": 6,
        "cache_read": 0.5,
        "tiers": [
          {
            "input": 4,
            "output": 12,
            "cache_read": 1,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 12,
          "cache_read": 1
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
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/grok-4.7",
      "digest": "ace1441823abb4fa7d5ef08edb748a6edcdbe96e70df05110247f3767acaf46e"
    },
    "local": {
      "provider": "opencode",
      "id": "grok-4.7"
    },
    "apiID": "grok-4.7",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Grok 4.7",
      "description": "xAI's frontier model for long-running agents, coding, knowledge work, and visual projects",
      "family": "grok",
      "releaseDate": "2026-09-21",
      "lastUpdated": "2026-09-21",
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
        "input": 2,
        "output": 6,
        "cache_read": 0.5,
        "tiers": [
          {
            "input": 4,
            "output": 12,
            "cache_read": 1,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 4,
          "output": 12,
          "cache_read": 1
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
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/grok-build-0.1",
      "digest": "44d618e4604b107cc211ddc9b72bcdef62645efb505a6339c7dc9886412d5c6a"
    },
    "local": {
      "provider": "opencode",
      "id": "grok-build-0.1"
    },
    "apiID": "grok-build-0.1",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Grok Build 0.1",
      "description": "Fast Grok coding model tuned for agentic engineering and iterative edits",
      "family": "grok-build",
      "releaseDate": "2026-04-16",
      "lastUpdated": "2026-04-16",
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
        "context": 256000,
        "output": 256000
      },
      "cost": {
        "input": 1,
        "output": 2,
        "cache_read": 0.2
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/grok-code",
      "digest": "b9a84f412b3ceb3897dabf232970e009ee67a6f4033922357641ca91119273db"
    },
    "local": {
      "provider": "opencode",
      "id": "grok-code"
    },
    "apiID": "grok-code",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Grok Code Fast 1",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "grok-code",
      "releaseDate": "2025-08-28",
      "lastUpdated": "2025-08-28",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 256000,
        "output": 256000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0,
        "cache_write": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/hy3-free",
      "digest": "d354cdbe517270dadffaa320dee9c4ddb05fb4bb28f812efd1f73150d9492d78"
    },
    "local": {
      "provider": "opencode",
      "id": "hy3-free"
    },
    "apiID": "hy3-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Hy3 Free",
      "description": "Tencent Hy reasoning model for coding, instruction following, and agent tasks",
      "family": "hy-free",
      "releaseDate": "2026-07-06",
      "lastUpdated": "2026-07-06",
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
        "context": 190000,
        "output": 64000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/hy3-preview-free",
      "digest": "b798386dc9cc00df8a2b071f60e777cb2fa1eae3b769a80fb5f785155aca2bba"
    },
    "local": {
      "provider": "opencode",
      "id": "hy3-preview-free"
    },
    "apiID": "hy3-preview-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Hy3 preview Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "hy-free",
      "releaseDate": "2026-04-20",
      "lastUpdated": "2026-04-20",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 256000,
        "output": 64000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/hy4",
      "digest": "a0f5d24f21f9c3b88f9929c699a4af80f09198922dd1295d66865b36635b655b"
    },
    "local": {
      "provider": "opencode",
      "id": "hy4"
    },
    "apiID": "hy4",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Hy4",
      "description": "A next-generation multimodal productivity model with significantly enhanced Agent and complex task execution capabilities.",
      "family": "hy",
      "releaseDate": "2026-11-04",
      "lastUpdated": "2026-11-04",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1048576,
        "input": 983040,
        "output": 65536
      },
      "cost": {
        "input": 0.834,
        "output": 2.501,
        "cache_read": 0.042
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/hy4-flash-free",
      "digest": "e2a9875c9843d1e6231655d81a391ea66238237137f5296f6368c76ef523b5fb"
    },
    "local": {
      "provider": "opencode",
      "id": "hy4-flash-free"
    },
    "apiID": "hy4-flash-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Hy4.1 flash Free",
      "description": "Tencent's lower-cost Hy4 tier for everyday agent and productivity tasks, with image understanding and a 1M-token context window.",
      "family": "hy-flash-free",
      "releaseDate": "2026-11-16",
      "lastUpdated": "2026-11-16",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1048576,
        "input": 983040,
        "output": 65536
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/iceman-free",
      "digest": "c5793d0d38648fe91ccad161f0401c50c08f6717bb41a3496375f9412a3831db"
    },
    "local": {
      "provider": "opencode",
      "id": "iceman-free"
    },
    "apiID": "iceman-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Iceman Free",
      "description": "Stealth model, free for a limited time",
      "releaseDate": "2026-11-06",
      "lastUpdated": "2026-11-06",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": false,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/inkling-2-small-free",
      "digest": "d247f1ef2a94de06a72f2e1f66a61486c2cce148cabe54e2216e6c159ce00fd4"
    },
    "local": {
      "provider": "opencode",
      "id": "inkling-2-small-free"
    },
    "apiID": "inkling-2-small-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Inkling 2 Small Free",
      "description": "Inkling 2 Small, free for a limited time",
      "family": "inkling-small-free",
      "releaseDate": "2026-11-05",
      "lastUpdated": "2026-11-12",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1048576,
        "output": 262144
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0,
        "cache_write": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "minimal",
            "low",
            "medium",
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k2",
      "digest": "3f853f98fc15bd999ee3ebe64e3c7f1b7a08f9032fbe2f222d13267386c4c508"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k2"
    },
    "apiID": "kimi-k2",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Kimi K2",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "kimi",
      "releaseDate": "2025-09-05",
      "lastUpdated": "2025-09-05",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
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
        "output": 262144
      },
      "cost": {
        "input": 0.4,
        "output": 2.5,
        "cache_read": 0.4
      }
    },
    "unsupported": {
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k2-thinking",
      "digest": "1008bb9589e2e15667f22603ad88489575b574d0e6469093b8f61a48a649d7b3"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k2-thinking"
    },
    "apiID": "kimi-k2-thinking",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Kimi K2 Thinking",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "kimi",
      "releaseDate": "2025-11-06",
      "lastUpdated": "2025-11-06",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "output": 262144
      },
      "cost": {
        "input": 0.4,
        "output": 2.5,
        "cache_read": 0.4
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k2.5",
      "digest": "0189f71f18be6784129dc2f3f40d94665cfaa15f34df5e118d264a4879bd1b9a"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k2.5"
    },
    "apiID": "kimi-k2.5",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Kimi K2.5",
      "description": "Kimi multimodal agent model for visual understanding, coding, and planning",
      "family": "kimi",
      "releaseDate": "2026-01-27",
      "lastUpdated": "2026-01-27",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "temperature": false,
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
        "output": 65536
      },
      "cost": {
        "input": 0.6,
        "output": 3,
        "cache_read": 0.1
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k2.5-free",
      "digest": "9b442367a2fb280ecd46927b115b1af65e2f78c96f37eb3a5697f102de30081b"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k2.5-free"
    },
    "apiID": "kimi-k2.5-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Kimi K2.5 Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "kimi-free",
      "releaseDate": "2026-01-27",
      "lastUpdated": "2026-01-27",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "temperature": false,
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
        "output": 262144
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k2.6",
      "digest": "141250df60f990244b8d55a8e4a034d3fda33dcb76bab65ba843c278ec7ebaca"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k2.6"
    },
    "apiID": "kimi-k2.6",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Kimi K2.6",
      "description": "Kimi multimodal agent model for visual understanding, coding, and planning",
      "family": "kimi",
      "releaseDate": "2026-04-20",
      "lastUpdated": "2026-04-20",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 65536
      },
      "cost": {
        "input": 0.95,
        "output": 4,
        "cache_read": 0.16
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k3",
      "digest": "3e9e6cac153829d390dacceac11db6ba05caad8c6142c66c8c5a787ba91edbc4"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k3"
    },
    "apiID": "kimi-k3",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3",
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
          "image",
          "video"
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
        "input": 3,
        "output": 15,
        "cache_read": 0.3,
        "cache_write": 3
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
            "high",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k3.1-pro",
      "digest": "a12fd5c6c8fd7c607d6e6341b426d17285aead802c7113cf6bf3e8b1a32a3031"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k3.1-pro"
    },
    "apiID": "kimi-k3.1-pro",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3.1 Pro",
      "description": "Multimodal Kimi model with a 1M-token context window and always-on reasoning, for coding, 3D creation and financial research",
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
          "image",
          "video"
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
        "input": 2,
        "output": 10,
        "cache_read": 0.2,
        "cache_write": 2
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/kimi-k3.1-pro-fast",
      "digest": "3f95ac06e6150dc4c205fe7d227dcbd81c08543c6c513e14b17f979538868aa5"
    },
    "local": {
      "provider": "opencode",
      "id": "kimi-k3.1-pro-fast"
    },
    "apiID": "kimi-k3.1-pro-fast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3.1 Pro Fast",
      "description": "Multimodal Kimi model with a 1M-token context window and always-on reasoning, for coding, 3D creation and financial research",
      "family": "kimi-pro",
      "releaseDate": "2026-12-19",
      "lastUpdated": "2026-12-19",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "structuredOutput": true,
        "temperature": false,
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
        "context": 1048576,
        "output": 1048576
      },
      "cost": {
        "input": 4,
        "output": 20,
        "cache_read": 0.4,
        "cache_write": 4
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/laguna-s-2.1-free",
      "digest": "141237946993f8fc5aaf7f572738e1a0e38af9d21074cb351aa2b59168f24c81"
    },
    "local": {
      "provider": "opencode",
      "id": "laguna-s-2.1-free"
    },
    "apiID": "laguna-s-2.1-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Laguna S 2.1 Free",
      "description": "Agentic coding model from Poolside in the XS size class for local deployment",
      "family": "laguna-s-free",
      "releaseDate": "2026-07-21",
      "lastUpdated": "2026-07-21",
      "openWeights": true,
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
        "context": 256000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ling-2.6-flash-free",
      "digest": "8913f1129733f781169587e827a9bd3dc5dda94e67eed8581999170d3af736c4"
    },
    "local": {
      "provider": "opencode",
      "id": "ling-2.6-flash-free"
    },
    "apiID": "ling-2.6-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ling 2.6 Flash Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "ling-flash-free",
      "releaseDate": "2026-04-28",
      "lastUpdated": "2026-04-28",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262100,
        "output": 32800
      },
      "cost": {
        "input": 0,
        "output": 0
      }
    },
    "unsupported": {
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ling-3.0-flash-fin-free",
      "digest": "fa6e3ecba93f82d28b2df8b10aab143ca3f936bf32899fcf1ac0d0222ebf8a84"
    },
    "local": {
      "provider": "opencode",
      "id": "ling-3.0-flash-fin-free"
    },
    "apiID": "ling-3.0-flash-fin-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ling 3.0 Flash Fin Free",
      "description": "Finance-enhanced model for financial research, multi-step investment workflows, and long-horizon planning and execution",
      "family": "ling-flash-free",
      "releaseDate": "2026-08-27",
      "lastUpdated": "2026-09-03",
      "openWeights": true,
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
        "context": 262144,
        "output": 32768
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ling-3.0-flash-free",
      "digest": "32821b8b3ad64f8b861040bdf705eb7b1bc0b2b5055dcb7019565ddb400f7e2a"
    },
    "local": {
      "provider": "opencode",
      "id": "ling-3.0-flash-free"
    },
    "apiID": "ling-3.0-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ling-3.0-flash Free",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "ling-flash-free",
      "releaseDate": "2026-07-23",
      "lastUpdated": "2026-07-23",
      "openWeights": true,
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
        "context": 262144,
        "output": 32768
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ling-3.0-tiny-free",
      "digest": "e13dc2760967a4327adb38e73de2bd8f3bb306a9ab2bbc674eeeb9453c99318a"
    },
    "local": {
      "provider": "opencode",
      "id": "ling-3.0-tiny-free"
    },
    "apiID": "ling-3.0-tiny-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ling-3.0-tiny Free",
      "description": "Compact MoE model for responsive agents, instruction following, and multi-turn conversations",
      "family": "ling-tiny-free",
      "releaseDate": "2026-08-07",
      "lastUpdated": "2026-08-07",
      "openWeights": true,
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
        "context": 262144,
        "output": 32768
      },
      "cost": {
        "input": 0,
        "output": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ling-3.1-flash-free",
      "digest": "7355d53c7870f110d3ad54de189969c41d07c6acabefa987d789f4e6247d560e"
    },
    "local": {
      "provider": "opencode",
      "id": "ling-3.1-flash-free"
    },
    "apiID": "ling-3.1-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ling 3.1 Flash Free",
      "description": "Efficient model for low-latency assistance, extraction, and routine automation",
      "family": "ling-flash-free",
      "releaseDate": "2026-09-29",
      "lastUpdated": "2026-09-29",
      "openWeights": true,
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
        "context": 262144,
        "output": 32768
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ll-alpha-free",
      "digest": "bbe45def9cfd70ff0a08db68a01c3572082bfca09ba7f586e7aa5dcf6b459d71"
    },
    "local": {
      "provider": "opencode",
      "id": "ll-alpha-free"
    },
    "apiID": "ll-alpha-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "LL Alpha Free",
      "description": "Best in class local model",
      "releaseDate": "2026-10-15",
      "lastUpdated": "2026-10-15",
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
        "output": 65536
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/longcat-2.0-free",
      "digest": "b77472c307afd730545383e213cbb5ce530dc6d5034e20ac1ef11d84edb16bf3"
    },
    "local": {
      "provider": "opencode",
      "id": "longcat-2.0-free"
    },
    "apiID": "longcat-2.0-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "LongCat-2.0 Free",
      "description": "Meituan LongCat-2.0, a reasoning model with tool calling and a 1M-token context window",
      "family": "longcat-free",
      "releaseDate": "2026-06-30",
      "lastUpdated": "2026-06-30",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/longcat-2.5-free",
      "digest": "7c72d43416c2f1e49658e994d846d40fbae9f5c013a236ee7f930c511c232d6d"
    },
    "local": {
      "provider": "opencode",
      "id": "longcat-2.5-free"
    },
    "apiID": "longcat-2.5-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "LongCat 2.5 Free",
      "description": "Meituan's multimodal reasoning model for long-horizon coding and agent tasks, with visual understanding and a 1M-token context window",
      "family": "longcat-free",
      "releaseDate": "2026-11-02",
      "lastUpdated": "2026-11-02",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1000000,
        "output": 262144
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/longcat-2.5-preview-free",
      "digest": "0fa8ff6a30370bdbdab073dc925fef74950e9aa1e39a553442200a65f6b570be"
    },
    "local": {
      "provider": "opencode",
      "id": "longcat-2.5-preview-free"
    },
    "apiID": "longcat-2.5-preview-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "LongCat 2.5 Preview Free",
      "description": "Meituan's multimodal reasoning model for coding and agent tasks, with image understanding and a 1M-token context window",
      "family": "longcat-free",
      "releaseDate": "2026-09-25",
      "lastUpdated": "2026-09-25",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1000000,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/mimo-v2-flash-free",
      "digest": "7fffce560be433e9cdd9c1b0bf2c85dd6c8fa7ccf33952b65032eaed3d29925a"
    },
    "local": {
      "provider": "opencode",
      "id": "mimo-v2-flash-free"
    },
    "apiID": "mimo-v2-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiMo V2 Flash Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "mimo-flash-free",
      "releaseDate": "2025-12-16",
      "lastUpdated": "2026-02-04",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/mimo-v2-omni-free",
      "digest": "911cf12eadd4f4c0d0097b66c400042241680df33597f8cf45a0f78ebcd689cc"
    },
    "local": {
      "provider": "opencode",
      "id": "mimo-v2-omni-free"
    },
    "apiID": "mimo-v2-omni-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiMo V2 Omni Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "mimo-omni-free",
      "releaseDate": "2026-03-18",
      "lastUpdated": "2026-03-18",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262144,
        "output": 64000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/mimo-v2-pro-free",
      "digest": "ba36d55553ef4263b351b65bb0461470aa473220e0725d078f5b96fec5625fbe"
    },
    "local": {
      "provider": "opencode",
      "id": "mimo-v2-pro-free"
    },
    "apiID": "mimo-v2-pro-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiMo V2 Pro Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "mimo-pro-free",
      "releaseDate": "2026-03-18",
      "lastUpdated": "2026-03-18",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 64000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/mimo-v2.5-free",
      "digest": "70e6730a856e982cc10243c28b29b28962ba90ef18f93cec38398209319a870e"
    },
    "local": {
      "provider": "opencode",
      "id": "mimo-v2.5-free"
    },
    "apiID": "mimo-v2.5-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiMo V2.5 Free",
      "description": "MiMo omni model for text, image, video, audio, and agents",
      "family": "mimo-free",
      "releaseDate": "2026-04-22",
      "lastUpdated": "2026-04-22",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 200000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/mimo-v2.6-flash-free",
      "digest": "a72f9179530838c5fac421801d38a0e96e828acbb8445d2fdf499e2b29f6641a"
    },
    "local": {
      "provider": "opencode",
      "id": "mimo-v2.6-flash-free"
    },
    "apiID": "mimo-v2.6-flash-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiMo-V2.6-Flash Free",
      "description": "MiMo Flash model for multimodal coding agents and long-context automation",
      "family": "mimo-flash-free",
      "releaseDate": "2026-09-22",
      "lastUpdated": "2026-09-22",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 200000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m2.1",
      "digest": "f7164ed8372460a6178a496793777d7b3a00727f384218458b5f550081ab5bd9"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m2.1"
    },
    "apiID": "minimax-m2.1",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiniMax-M2.1",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "minimax-m",
      "releaseDate": "2025-12-23",
      "lastUpdated": "2025-12-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 131072
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.1
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m2.1-free",
      "digest": "43d05f1c289197686874af2af7f9b16ab8905da0374de96d1031066c744a16a1"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m2.1-free"
    },
    "apiID": "minimax-m2.1-free",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiniMax-M2.1 Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "minimax-m-free",
      "releaseDate": "2025-12-23",
      "lastUpdated": "2025-12-23",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m2.5",
      "digest": "ae2182577f411e78a3777999096ac7ad84b71f9eca094dbb048f879e2cb201a3"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m2.5"
    },
    "apiID": "minimax-m2.5",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax-M2.5",
      "description": "MiniMax model for chat, coding, office work, and agentic tasks",
      "family": "minimax-m",
      "releaseDate": "2026-02-12",
      "lastUpdated": "2026-02-12",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 131072
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.06
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m2.5-free",
      "digest": "a6592d8697c5b9093419de8900d3e7fd53ff2ec91d0d87d4d2ac3e5af120630c"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m2.5-free"
    },
    "apiID": "minimax-m2.5-free",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiniMax-M2.5 Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "minimax-m-free",
      "releaseDate": "2026-02-12",
      "lastUpdated": "2026-02-12",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m2.7",
      "digest": "7be3bfbd8f56f296a44f7e161ca19806fbb99853bef4881ed588edd81ac30878"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m2.7"
    },
    "apiID": "minimax-m2.7",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax-M2.7",
      "description": "MiniMax model for chat, coding, office work, and agentic tasks",
      "family": "minimax-m",
      "releaseDate": "2026-03-18",
      "lastUpdated": "2026-03-18",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 131072
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.06
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m3",
      "digest": "25e5afbe087f7b754c1cf2a3a68a2fa213f1cb9b3dd41dbae6a65802ca78a163"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m3"
    },
    "apiID": "minimax-m3",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax-M3",
      "description": "MiniMax multimodal model for long-context coding, perception, and agent planning",
      "family": "minimax-m",
      "releaseDate": "2026-06-01",
      "lastUpdated": "2026-06-01",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 512000,
        "output": 128000
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.06
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m3-free",
      "digest": "6c2ae1668b72e22044af087e7ea9a2d5dbc7c22d0843428f12950e3373fad557"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m3-free"
    },
    "apiID": "minimax-m3-free",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiniMax-M3 Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "minimax-m-free",
      "releaseDate": "2026-06-01",
      "lastUpdated": "2026-06-01",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 200000,
        "output": 32000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m3.1-flash",
      "digest": "b37abf2931a5f4662b1af91c4cbffababa29fd20471956608f84521bd9100eb1"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m3.1-flash"
    },
    "apiID": "minimax-m3.1-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax M3.1 Flash",
      "description": "Frontier multimodal coding model with 1M context window and tunable thinking depth",
      "family": "minimax-m-flash",
      "releaseDate": "2026-10-19",
      "lastUpdated": "2026-10-19",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 524288
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.015,
        "cache_write": 0.15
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/minimax-m3.1-flash-free",
      "digest": "71f5d0c0006b639b874bce68bb7bd8d7ff5c12fa0176e374d1a44d1f89e267a0"
    },
    "local": {
      "provider": "opencode",
      "id": "minimax-m3.1-flash-free"
    },
    "apiID": "minimax-m3.1-flash-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "MiniMax M3.1 Flash Free",
      "description": "Frontier multimodal coding model with 1M context window and tunable thinking depth",
      "family": "minimax-m-flash-free",
      "releaseDate": "2026-10-19",
      "lastUpdated": "2026-10-19",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 524288
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/mistral-large-4",
      "digest": "48c58f782bc6aa18a6f6d3b6ac3a3c1bf083cc867373a92f81343825b2fef934"
    },
    "local": {
      "provider": "opencode",
      "id": "mistral-large-4"
    },
    "apiID": "mistral-large-4",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Mistral Large 4",
      "description": "Mistral's 1T-parameter multimodal MoE for reasoning, coding, and agentic work",
      "family": "mistral-large",
      "releaseDate": "2026-10-05",
      "lastUpdated": "2026-10-05",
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
        "context": 524288,
        "output": 262144
      },
      "cost": {
        "input": 0.68,
        "output": 2.09,
        "cache_read": 0.07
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
        "npm": "@ai-sdk/mistral",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-ember-1.0",
      "digest": "cd762785afb86d4b01358a9eae4a1b6a404f303d2fad6d05d51e473a23c2822c"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-ember-1.0"
    },
    "apiID": "muse-ember-1.0",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Ember 1.0",
      "description": "Reasoning model from Meta with text, image, video and PDF input and tool use",
      "family": "muse-ember",
      "releaseDate": "2026-11-09",
      "lastUpdated": "2026-11-09",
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
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 270000
      },
      "cost": {
        "input": 0.1,
        "output": 0.5,
        "cache_read": 0.004,
        "cache_write": 0,
        "tiers": [
          {
            "input": 0.3,
            "output": 1.5,
            "cache_read": 0.012,
            "cache_write": 0,
            "tier": {
              "type": "context",
              "size": 200000
            }
          }
        ],
        "context_over_200k": {
          "input": 0.3,
          "output": 1.5,
          "cache_read": 0.012,
          "cache_write": 0
        }
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-ember-1.1",
      "digest": "582f9c0c99aa81e6f481a0a768dc9a60ba64e77ed5fcaf74676c2186b325a226"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-ember-1.1"
    },
    "apiID": "muse-ember-1.1",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Ember 1.1",
      "description": "Muse Ember 1.1 is Meta's efficient reasoning model for high-volume agent work: tool calls, coding subtasks, routing, extraction, and document and image understanding. It improves agentic task completion over Muse Ember 1.0.",
      "family": "muse-ember",
      "releaseDate": "2026-12-18",
      "lastUpdated": "2026-12-18",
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
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 270000
      },
      "cost": {
        "input": 0.07,
        "output": 0.35,
        "cache_read": 0.002
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-ember-1.1-free",
      "digest": "54c72a09071d4cebdfe434cc2911ead69d580abeb7dc0323a091c9d00ab632c0"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-ember-1.1-free"
    },
    "apiID": "muse-ember-1.1-free",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Ember 1.1 Free",
      "description": "Muse Ember 1.1 is Meta's efficient reasoning model for agent work, free for a limited time",
      "family": "muse-ember-free",
      "releaseDate": "2026-12-08",
      "lastUpdated": "2026-12-08",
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
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 270000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-spark-1.2",
      "digest": "6a2e0f2479bb998ed73e6ec002d6b5986b05fc0311d62d7ba5400ecaee3ab15a"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-spark-1.2"
    },
    "apiID": "muse-spark-1.2",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Spark 1.2",
      "description": "Muse Spark 1.2 is a coding-focused update to Muse Spark 1.1 with improvements in code generation, complex debugging, codebase understanding, and end-to-end developer workflows.",
      "family": "muse-spark",
      "releaseDate": "2026-08-05",
      "lastUpdated": "2026-08-05",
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
          "video",
          "pdf",
          "audio"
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
        "input": 1.25,
        "output": 4.25,
        "cache_read": 0.15
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-spark-1.2-contributor-free",
      "digest": "ba07db914c0d1a2dfc349c866abb6ca806d3a2fa46cc32be555c7a7b6b3af8ff"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-spark-1.2-contributor-free"
    },
    "apiID": "muse-spark-1.2-contributor-free",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Muse Spark 1.2 Free",
      "description": "Muse Spark 1.2 is a coding-focused update to Muse Spark 1.1 with improvements in code generation, complex debugging, codebase understanding, and end-to-end developer workflows.",
      "family": "muse-spark-free",
      "releaseDate": "2026-08-05",
      "lastUpdated": "2026-08-05",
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
          "video",
          "pdf",
          "audio"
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-spark-1.3",
      "digest": "821bea3fac447cf8e4a9b1ebf0258f3e45e86cf48d76f7e16368cf85864f9974"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-spark-1.3"
    },
    "apiID": "muse-spark-1.3",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Spark 1.3",
      "description": "Muse Spark 1.3 is a multimodal reasoning model from Meta for long-running agentic, multi-agent, and coding workflows. It improves long-horizon agent collaboration, instruction following, and coding efficiency relative to Muse Spark 1.2.",
      "family": "muse-spark",
      "releaseDate": "2026-09-02",
      "lastUpdated": "2026-09-02",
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
          "video",
          "pdf",
          "audio"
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
        "input": 1.25,
        "output": 4.25,
        "cache_read": 0.15
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-spark-1.3-contributor-free",
      "digest": "b3bbfc7a4f13e783f103299baafabf501c1bf93e205df6bc4d429c153c85f0a7"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-spark-1.3-contributor-free"
    },
    "apiID": "muse-spark-1.3-contributor-free",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Muse Spark 1.3 Free",
      "description": "Muse Spark 1.3 is a multimodal reasoning model from Meta for coding and agentic workflows.",
      "family": "muse-spark-free",
      "releaseDate": "2026-09-02",
      "lastUpdated": "2026-09-02",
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
          "video",
          "pdf",
          "audio"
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/muse-wonder-1.0",
      "digest": "7aa5849514a7d4a78f0d716cc237d25b7e28a1f5fe4c60350c1cbee1554d0dd5"
    },
    "local": {
      "provider": "opencode",
      "id": "muse-wonder-1.0"
    },
    "apiID": "muse-wonder-1.0",
    "format": "openai",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Wonder",
      "description": "Muse Wonder is a frontier multimodal reasoning model from Meta for personal and professional agents, long-horizon coding, and computer use. It combines Active Memory, which carries relevant context across conversations, with Active Focus, which keeps it working through blockers toward a goal.",
      "family": "muse-wonder",
      "releaseDate": "2026-10-12",
      "lastUpdated": "2026-10-12",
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
          "video",
          "pdf",
          "audio"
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
        "input": 4,
        "output": 20,
        "cache_read": 0.2
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/nemotron-3-super-free",
      "digest": "09c05e06ef6909bcfc8af4df83b559367fb169b6be410baab5dd2ac6beaa764d"
    },
    "local": {
      "provider": "opencode",
      "id": "nemotron-3-super-free"
    },
    "apiID": "nemotron-3-super-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Nemotron 3 Super Free",
      "description": "Nemotron middle tier for collaborative agents and high-volume reasoning workloads",
      "family": "nemotron-super-free",
      "releaseDate": "2026-03-11",
      "lastUpdated": "2026-03-11",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 204800,
        "output": 128000
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/nemotron-3-ultra-free",
      "digest": "1040cf6fcddcc2cd6430d235dcf4991e64c95694a918827d40a870ed2820b976"
    },
    "local": {
      "provider": "opencode",
      "id": "nemotron-3-ultra-free"
    },
    "apiID": "nemotron-3-ultra-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Nemotron 3 Ultra Free",
      "description": "Largest Nemotron 3 model for maximum open-weight reasoning and agent accuracy",
      "family": "nemotron-ultra-free",
      "releaseDate": "2026-06-04",
      "lastUpdated": "2026-06-04",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/nemotron-3.5-lightning-free",
      "digest": "7dae2ca8182367c409a944cf928cec3660e44dd54d7ce75c7da5766112a5814a"
    },
    "local": {
      "provider": "opencode",
      "id": "nemotron-3.5-lightning-free"
    },
    "apiID": "nemotron-3.5-lightning-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Nemotron 3.5 Lightning Free",
      "description": "Fast NVIDIA Nemotron MoE for reliable agentic tasks across enterprise workloads",
      "family": "nemotron-lightning-free",
      "releaseDate": "2026-08-11",
      "lastUpdated": "2026-08-11",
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
        "output": 262144
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/nemotron-3.5-super-vl",
      "digest": "2baf0e6db37b4767e25cf3ec7a2913d63111a13e43fc96cadc1377cc80d883da"
    },
    "local": {
      "provider": "opencode",
      "id": "nemotron-3.5-super-vl"
    },
    "apiID": "nemotron-3.5-super-vl",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Nemotron 3.5 Super VL",
      "description": "NVIDIA vision-language reasoning model for text, image, and video understanding and agentic tool use",
      "family": "nemotron-super",
      "releaseDate": "2026-10-15",
      "lastUpdated": "2026-10-15",
      "openWeights": true,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 262144
      },
      "cost": {
        "input": 0.15,
        "output": 0.5,
        "cache_read": 0.02
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/nemotron-3.5-super-vl-free",
      "digest": "4ca5d6f26826c2ea9b20cf05f12c88cf95a783c0d63e63e2cdd58bb3731844b2"
    },
    "local": {
      "provider": "opencode",
      "id": "nemotron-3.5-super-vl-free"
    },
    "apiID": "nemotron-3.5-super-vl-free",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Nemotron 3.5 Super VL Free",
      "description": "NVIDIA vision-language reasoning model for text, image, and video understanding and agentic tool use",
      "family": "nemotron-super-free",
      "releaseDate": "2026-10-15",
      "lastUpdated": "2026-10-15",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "input": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/north-mini-code-free",
      "digest": "882aa1ad68c44c089b147380f44990a25d2193dccde44fbc44204cd22f1ba6fc"
    },
    "local": {
      "provider": "opencode",
      "id": "north-mini-code-free"
    },
    "apiID": "north-mini-code-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "North Mini Code Free",
      "description": "Cohere coding model for practical software engineering and agentic edits",
      "family": "north-mini-free",
      "releaseDate": "2026-06-09",
      "lastUpdated": "2026-06-09",
      "openWeights": true,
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
        "context": 256000,
        "output": 64000
      },
      "cost": {
        "input": 0,
        "output": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/pulse-alpha-free",
      "digest": "41d238aaffc2e39c09abc0b2051cabafeb10ecd1c17a2767b9bc3cd42e50906e"
    },
    "local": {
      "provider": "opencode",
      "id": "pulse-alpha-free"
    },
    "apiID": "pulse-alpha-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Pulse Alpha Free",
      "description": "Stealth reasoning model with text and image input and tool use",
      "releaseDate": "2026-11-02",
      "lastUpdated": "2026-11-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      ],
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3-coder",
      "digest": "b743a2bbc169d2526384731647a2598620a4176b38bcc806eb7db7082fd1160f"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3-coder"
    },
    "apiID": "qwen3-coder",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Qwen3 Coder",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "qwen-coder",
      "releaseDate": "2025-07-22",
      "lastUpdated": "2025-07-22",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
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
        "input": 0.45,
        "output": 1.8
      }
    },
    "unsupported": {
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3.5-plus",
      "digest": "403c6ee221d4b56e1b40293f9d94a6c027cfe52498e628182eb22d91859acf5e"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3.5-plus"
    },
    "apiID": "qwen3.5-plus",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen3.5 Plus",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "qwen-plus",
      "releaseDate": "2026-02-16",
      "lastUpdated": "2026-02-16",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 65536
      },
      "cost": {
        "input": 0.2,
        "output": 1.2,
        "cache_read": 0.02,
        "cache_write": 0.25
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens"
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3.6-plus",
      "digest": "0181d79429a05b989419e798e7dc6a708c3f44cd211d834e52c6b14d76110abf"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3.6-plus"
    },
    "apiID": "qwen3.6-plus",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen3.6 Plus",
      "description": "Multimodal reasoning model for visual analysis, planning, and tool use",
      "family": "qwen-plus",
      "releaseDate": "2026-04-02",
      "lastUpdated": "2026-04-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 65536
      },
      "cost": {
        "input": 0.5,
        "output": 3,
        "cache_read": 0.05,
        "cache_write": 0.625
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens"
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3.6-plus-free",
      "digest": "f8c3b09fe5e1f31fd7be3bf4990acd93c75fb2252503970d168f6ed13685913a"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3.6-plus-free"
    },
    "apiID": "qwen3.6-plus-free",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Qwen3.6 Plus Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "qwen-plus-free",
      "releaseDate": "2026-04-02",
      "lastUpdated": "2026-04-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 65536
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens"
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3.8-flash",
      "digest": "518ce520878519fd9f55760ea09451931c6fe6d835e43168ceec4828f12d3f24"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3.8-flash"
    },
    "apiID": "qwen3.8-flash",
    "format": "anthropic",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen3.8 Flash",
      "description": "Qwen vision-language model for visual reasoning, documents, and agent tasks",
      "family": "qwen-flash",
      "releaseDate": "2026-08-26",
      "lastUpdated": "2026-08-26",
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
        "input": 0.15,
        "output": 0.47,
        "cache_read": 0.016,
        "cache_write": 0.2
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
            "xhigh"
          ]
        },
        {
          "type": "budget_tokens"
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3.8-max",
      "digest": "b0523c273fae7f146c1eba3835e2b61bcf10b2ad70338593313f9e02a71f2e78"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3.8-max"
    },
    "apiID": "qwen3.8-max",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen3.8 Max",
      "description": "2.4-trillion-parameter MoE flagship for coding, professional work, multimodal understanding, and long-horizon agentic workflows",
      "family": "qwen-max",
      "releaseDate": "2026-08-03",
      "lastUpdated": "2026-08-03",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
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
        "output": 131072
      },
      "cost": {
        "input": 2,
        "output": 6,
        "cache_read": 0.25,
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
            "xhigh"
          ]
        },
        {
          "type": "budget_tokens",
          "min": 1024
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen3.8-omni-flash",
      "digest": "4ebfd444cb19a0e7dca80b25149bd0d14a0cc1caa9fb195a1a52bdb2f44ed9f7"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen3.8-omni-flash"
    },
    "apiID": "qwen3.8-omni-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen3.8 Omni Flash",
      "description": "Qwen omni model for text, vision, audio, and multimodal agent tasks",
      "family": "qwen-omni-flash",
      "releaseDate": "2026-09-17",
      "lastUpdated": "2026-09-17",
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
          "audio",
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
        "input": 0.113,
        "output": 0.382,
        "cache_read": 0.014,
        "cache_write": 0.113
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
            "xhigh"
          ]
        },
        {
          "type": "budget_tokens"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/qwen4-max-free",
      "digest": "edb911ac587d357d820b13c2d7e57ebbbe9c3b7e02d1d9dcf0dd99ebfbae5e52"
    },
    "local": {
      "provider": "opencode",
      "id": "qwen4-max-free"
    },
    "apiID": "qwen4-max-free",
    "format": "anthropic",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Qwen4 Max Free",
      "description": "Flagship multimodal model for coding, office productivity, frontend design, and complex agentic tasks",
      "family": "qwen-max-free",
      "releaseDate": "2026-11-16",
      "lastUpdated": "2026-11-16",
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
          "video"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1000000,
        "output": 262144
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0,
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
            "high",
            "xhigh"
          ]
        },
        {
          "type": "budget_tokens",
          "max": 262144
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/anthropic",
        "api": "https://opencode.ai/inference/anthropic/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/ring-2.6-1t-free",
      "digest": "f4bbf777675c9ae2b97a4e553ce385ad5b5be9232585cb88ad9831ba4c4b0725"
    },
    "local": {
      "provider": "opencode",
      "id": "ring-2.6-1t-free"
    },
    "apiID": "ring-2.6-1t-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ring 2.6 1T Free",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "ring-free",
      "releaseDate": "2026-05-14",
      "lastUpdated": "2026-05-14",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 262000,
        "output": 66000
      },
      "cost": {
        "input": 0,
        "output": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "high",
            "xhigh"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/seaglass-alpha-free",
      "digest": "811b67917a703ff22e241acf6a6dfce3f466413a57ae72ab56a1305ef4f63eeb"
    },
    "local": {
      "provider": "opencode",
      "id": "seaglass-alpha-free"
    },
    "apiID": "seaglass-alpha-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Seaglass Alpha Free",
      "description": "Stealth reasoning model, free for a limited time",
      "releaseDate": "2026-11-26",
      "lastUpdated": "2026-11-26",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/space-bunny-free",
      "digest": "2f0f5fa8b8c5c08fc4ed891e68e2bf24ad84806ad479bf3fb0761856086c0a59"
    },
    "local": {
      "provider": "opencode",
      "id": "space-bunny-free"
    },
    "apiID": "space-bunny-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Space Bunny Free",
      "description": "Anonymous preview reasoning model for coding, agentic tasks, tool use, and multimodal input",
      "releaseDate": "2026-09-23",
      "lastUpdated": "2026-09-23",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "temperature": false,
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
        "context": 1048576,
        "input": 524288,
        "output": 524288
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0,
        "cache_write": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/step-5-preview-free",
      "digest": "4653fc4b1825f0b0e1ae2ae6663aeced4d3f797ee00aacc25b62242acb137724"
    },
    "local": {
      "provider": "opencode",
      "id": "step-5-preview-free"
    },
    "apiID": "step-5-preview-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Step 5 Preview Free",
      "description": "StepFun's next-generation flagship base model for coding and professional knowledge work, with native text, image, and video input and a 1M-token context window",
      "family": "step-free",
      "releaseDate": "2026-09-16",
      "lastUpdated": "2026-09-20",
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
        "input": 1000000,
        "output": 65536
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/subq-savant-1.4",
      "digest": "9429896b414aaed2c197bcaefb569e35bf7934b3dc7efc4dff16a7f8527ce7f7"
    },
    "local": {
      "provider": "opencode",
      "id": "subq-savant-1.4"
    },
    "apiID": "subq-savant-1.4",
    "format": "openai",
    "lifecycle": "beta",
    "metadata": {
      "name": "SubQ Savant 1.4",
      "description": "Subquadratic's long-context reasoning model that reads up to 4M tokens in one request, with tool calling, structured outputs, and image and PDF input",
      "family": "subq-savant",
      "releaseDate": "2026-12-25",
      "lastUpdated": "2026-12-25",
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
        "context": 4194304,
        "output": 4194304
      },
      "cost": {
        "input": 0.1,
        "output": 0.5,
        "cache_read": 0.01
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/subq-savant-1.4-free",
      "digest": "51a9d551e7ff4eb07bf6cd13de94213c09b58427f2177809106903a40b7c9ced"
    },
    "local": {
      "provider": "opencode",
      "id": "subq-savant-1.4-free"
    },
    "apiID": "subq-savant-1.4-free",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "SubQ Savant 1.4 Free",
      "description": "Subquadratic's long-context reasoning model that reads up to 4M tokens in one request, with tool calling, structured outputs, and image and PDF input",
      "family": "subq-savant",
      "releaseDate": "2026-12-04",
      "lastUpdated": "2026-12-04",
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
        "context": 4194304,
        "output": 4194304
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/subq-savant-1.5",
      "digest": "494167f1db952c9c0aeab9bef47cb3f00aa869716c2d05e4cfc9cc9f9ee486c1"
    },
    "local": {
      "provider": "opencode",
      "id": "subq-savant-1.5"
    },
    "apiID": "subq-savant-1.5",
    "format": "openai",
    "lifecycle": "beta",
    "metadata": {
      "name": "SubQ Savant 1.5",
      "description": "Subquadratic's long-context reasoning model that reads up to 4M tokens in one request, with tool calling, structured outputs, and image and PDF input",
      "family": "subq-savant",
      "releaseDate": "2026-12-25",
      "lastUpdated": "2026-12-25",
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
        "context": 4194304,
        "output": 4194304
      },
      "cost": {
        "input": 0.1,
        "output": 0.5,
        "cache_read": 0.01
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
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/tidepool-alpha-free",
      "digest": "7a9db4fa89d4089bcce382be9b9539ef31adab4bf0a5a38113a6115da2d14363"
    },
    "local": {
      "provider": "opencode",
      "id": "tidepool-alpha-free"
    },
    "apiID": "tidepool-alpha-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Tidepool Alpha Free",
      "description": "Stealth reasoning model, free for a limited time",
      "releaseDate": "2026-11-18",
      "lastUpdated": "2026-11-18",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": true,
        "tools": true,
        "temperature": true,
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
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "low",
            "medium",
            "high",
            "xhigh",
            "max"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/tinsel-alpha-free",
      "digest": "633542203f968672b0ef5e839282e39f191b3f7e3a72ec14464ffe4a298b2fc4"
    },
    "local": {
      "provider": "opencode",
      "id": "tinsel-alpha-free"
    },
    "apiID": "tinsel-alpha-free",
    "format": "openai",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Tinsel Alpha Free",
      "description": "Stealth reasoning model, free for a limited time",
      "releaseDate": "2026-12-04",
      "lastUpdated": "2026-12-04",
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
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048576,
        "output": 524288
      },
      "cost": {
        "input": 0,
        "output": 0,
        "cache_read": 0
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "max"
          ]
        }
      ],
      "sourceProviderOptions": {
        "npm": "@ai-sdk/openai",
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/trinity-large-preview-free",
      "digest": "243581f1a322f6de648af0ccfd1b7456dd69fbb975d36c2670edeef116c565a0"
    },
    "local": {
      "provider": "opencode",
      "id": "trinity-large-preview-free"
    },
    "apiID": "trinity-large-preview-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Trinity Large Preview",
      "description": "Legacy model retained for compatibility with older integrations",
      "family": "trinity-large-free",
      "releaseDate": "2026-01-27",
      "lastUpdated": "2026-05-28",
      "openWeights": true,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": true,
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
        "input": 0,
        "output": 0
      }
    },
    "unsupported": {
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  },
  {
    "source": {
      "provider": "opencode",
      "path": "providers/opencode/models/x-preview-f-free",
      "digest": "a336649bd1ab496829a102a2e093f2881b6863d4aa8b7c12a3c977285498d8e2"
    },
    "local": {
      "provider": "opencode",
      "id": "x-preview-f-free"
    },
    "apiID": "x-preview-f-free",
    "format": "oa-compat",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Ox Alpha Free (Unlimited)",
      "description": "Stealth reasoning model for coding, agentic tasks, and tool use",
      "releaseDate": "2026-08-21",
      "lastUpdated": "2026-08-21",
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
        "input": 0,
        "output": 0,
        "cache_read": 0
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
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://opencode.ai/inference/openai/v1"
      }
    }
  }
] as const satisfies ReadonlyArray<GeneratedModel>
