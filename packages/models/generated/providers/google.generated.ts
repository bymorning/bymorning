import type { GeneratedModel } from "../../src/normalized.js"

export const models = [
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/deep-research-max-preview-04-2026",
      "digest": "8878c249e0aac24ec6f802e7fdb89b4639bf3959fb74a10708d89fce77cd7022"
    },
    "local": {
      "provider": "google",
      "id": "deep-research-max-preview-04-2026"
    },
    "apiID": "deep-research-max-preview-04-2026",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Deep Research Max Preview (Apr-21-2026)",
      "description": "Maximum-comprehensiveness agentic researcher for multi-step investigation, synthesis, and cited reports",
      "family": "gemini-deep-research-max",
      "releaseDate": "2026-04-21",
      "lastUpdated": "2026-04-21",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text",
          "image"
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
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/deep-research-preview-04-2026",
      "digest": "d28625a5191ce3ee60c7049b97395409e690eeecc00aa447de23120986d0501c"
    },
    "local": {
      "provider": "google",
      "id": "deep-research-preview-04-2026"
    },
    "apiID": "deep-research-preview-04-2026",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Deep Research Preview (Apr-21-2026)",
      "description": "Agentic model for autonomous multi-step research, synthesis, and cited reports",
      "family": "gemini-deep-research",
      "releaseDate": "2026-04-21",
      "lastUpdated": "2026-04-21",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": true,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "audio",
          "pdf"
        ],
        "output": [
          "text",
          "image"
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
      "reasoningOptions": []
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-2.5-flash",
      "digest": "b90f19b8d66257b42a562b6b129ca245d9a0e861a03b7ebe60cb95e9ef68974c"
    },
    "local": {
      "provider": "google",
      "id": "gemini-2.5-flash"
    },
    "apiID": "gemini-2.5-flash",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Gemini 2.5 Flash",
      "description": "Fast Gemini workhorse for multimodal apps where latency and price matter",
      "family": "gemini-flash",
      "releaseDate": "2025-06-17",
      "lastUpdated": "2025-06-17",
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
          "video",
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
        "cache_read": 0.03,
        "input_audio": 0.3
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens",
          "min": 0,
          "max": 24576
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-2.5-flash-image",
      "digest": "4e2f1074aa34c9563741cba898e6eca384a69d57f3813916a50f6cc9ca4f4bdb"
    },
    "local": {
      "provider": "google",
      "id": "gemini-2.5-flash-image"
    },
    "apiID": "gemini-2.5-flash-image",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Nano Banana",
      "description": "Nano Banana image model for fast generation, edits, and character-consistent assets",
      "family": "nano-banana",
      "releaseDate": "2025-10-02",
      "lastUpdated": "2025-10-02",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text",
          "image"
        ]
      },
      "limit": {
        "context": 65536,
        "output": 32768
      },
      "cost": {
        "input": 0.3,
        "output": 2.5
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-2.5-flash-lite",
      "digest": "43e2052ff0504e17a62b85eb61d7254c2acca3e83989d0b74350405733b1ed90"
    },
    "local": {
      "provider": "google",
      "id": "gemini-2.5-flash-lite"
    },
    "apiID": "gemini-2.5-flash-lite",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 2.5 Flash-Lite",
      "description": "Lean Gemini 2.5 lane for cheap multimodal traffic and quick agents",
      "family": "gemini-flash-lite",
      "releaseDate": "2025-07-22",
      "lastUpdated": "2025-07-22",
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
          "video",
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
        "input": 0.1,
        "output": 0.4,
        "cache_read": 0.01,
        "input_audio": 0.3
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        },
        {
          "type": "budget_tokens",
          "min": 512,
          "max": 24576
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-2.5-flash-preview-tts",
      "digest": "bff8d3a32aca639e67df6112e8203a77e9f99d9865cfe74f3a8cd531518937cf"
    },
    "local": {
      "provider": "google",
      "id": "gemini-2.5-flash-preview-tts"
    },
    "apiID": "gemini-2.5-flash-preview-tts",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 2.5 Flash Preview TTS",
      "description": "Speech generation model for controllable voice, narration, and audio delivery",
      "family": "gemini-tts-flash",
      "releaseDate": "2025-05-20",
      "lastUpdated": "2025-05-20",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "audio"
        ]
      },
      "limit": {
        "context": 8192,
        "output": 16384
      },
      "cost": {
        "input": 0.5,
        "output": 10
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-2.5-pro",
      "digest": "b41042eeb4ec4ea26056504107df4462eeb3637dad0749a738986b4c889e8ba0"
    },
    "local": {
      "provider": "google",
      "id": "gemini-2.5-pro"
    },
    "apiID": "gemini-2.5-pro",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Gemini 2.5 Pro",
      "description": "Google's proven reasoning model for coding, math, and multimodal analysis",
      "family": "gemini-pro",
      "releaseDate": "2025-06-17",
      "lastUpdated": "2025-06-17",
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
          "video",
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
        "cache_read": 0.15,
        "input_audio": 1.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "budget_tokens",
          "min": 128,
          "max": 32768
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-2.5-pro-preview-tts",
      "digest": "757edd7ea4e09541cdb6b6d92fd07731a89913612fddcf83e77d8231c9704e19"
    },
    "local": {
      "provider": "google",
      "id": "gemini-2.5-pro-preview-tts"
    },
    "apiID": "gemini-2.5-pro-preview-tts",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 2.5 Pro Preview TTS",
      "description": "Speech generation model for controllable voice, narration, and audio delivery",
      "family": "gemini-tts-pro",
      "releaseDate": "2025-05-20",
      "lastUpdated": "2025-05-20",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "audio"
        ]
      },
      "limit": {
        "context": 8192,
        "output": 16384
      },
      "cost": {
        "input": 1,
        "output": 20
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3-flash-preview",
      "digest": "c00710670e29d4cad8281d0b2134386bcace43d52511469fbc9296ffc076f66f"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3-flash-preview"
    },
    "apiID": "gemini-3-flash-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 3 Flash Preview",
      "description": "New Gemini flash lane bringing frontier-style multimodal reasoning to cheaper runs",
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
        "cache_read": 0.05,
        "input_audio": 1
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3-pro-image",
      "digest": "ccea38fcdb917ef27bf8bbfbbd243453a76c8c4ea148b7106708199362772856"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3-pro-image"
    },
    "apiID": "gemini-3-pro-image",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Nano Banana Pro",
      "description": "Nano Banana Pro for higher-fidelity image generation and design-heavy edits",
      "family": "nano-banana-pro",
      "releaseDate": "2026-05-28",
      "lastUpdated": "2026-05-28",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": false,
        "temperature": true,
        "input": [
          "text",
          "image"
        ],
        "output": [
          "text",
          "image"
        ]
      },
      "limit": {
        "context": 65536,
        "output": 32768
      },
      "cost": {
        "input": 2,
        "output": 12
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-flash-image",
      "digest": "4418504b9300c93d7c330d8eb09f18d9f3979755171a2ce3e14f992ad10edc29"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-flash-image"
    },
    "apiID": "gemini-3.1-flash-image",
    "format": "google",
    "lifecycle": "deprecated",
    "metadata": {
      "name": "Nano Banana 2",
      "description": "Image model for prompt-driven generation, editing, and visual design workflows",
      "family": "nano-banana",
      "releaseDate": "2026-05-28",
      "lastUpdated": "2026-05-28",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text",
          "image"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 32768
      },
      "cost": {
        "input": 0.5,
        "output": 3
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-flash-lite",
      "digest": "45a09d06da183b2d0a6d1e903d7bac6214ceeb560dbcf9df58ff0cd346148db4"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-flash-lite"
    },
    "apiID": "gemini-3.1-flash-lite",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini 3.1 Flash Lite",
      "description": "Low-latency Gemini model for high-volume multimodal and agent workloads",
      "family": "gemini-flash-lite",
      "releaseDate": "2026-05-07",
      "lastUpdated": "2026-05-07",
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
        "input": 0.25,
        "output": 1.5,
        "cache_read": 0.025,
        "input_audio": 0.5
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-flash-lite-image",
      "digest": "5a56e38d6983402b0fd57fb9a54a36189ec2591b852a36f5ce8e96973f2f6f3e"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-flash-lite-image"
    },
    "apiID": "gemini-3.1-flash-lite-image",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Nano Banana 2 Lite",
      "description": "Fastest, most cost-efficient Gemini image model for high-volume 1K generation and editing",
      "family": "nano-banana-lite",
      "releaseDate": "2026-06-30",
      "lastUpdated": "2026-06-30",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": true,
        "tools": false,
        "structuredOutput": false,
        "temperature": true,
        "input": [
          "text",
          "image",
          "video",
          "pdf"
        ],
        "output": [
          "text",
          "image"
        ]
      },
      "limit": {
        "context": 65536,
        "output": 4096
      },
      "cost": {
        "input": 0.25,
        "output": 1.5
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "minimal",
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-flash-live-preview",
      "digest": "b302498a71f51bbe0de8b0f28ba98b9cf47ac84c2dfe5bc704c8b05d022d0786"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-flash-live-preview"
    },
    "apiID": "gemini-3.1-flash-live-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 3.1 Flash Live Preview",
      "description": "High-quality, low-latency Live API model for real-time dialogue and voice-first AI applications",
      "family": "gemini-live",
      "releaseDate": "2026-03-26",
      "lastUpdated": "2026-03-26",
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
          "audio"
        ],
        "output": [
          "text",
          "audio"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 65536
      },
      "cost": {
        "input": 0.75,
        "output": 4.5,
        "input_audio": 3,
        "output_audio": 12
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-flash-tts-preview",
      "digest": "e0a4ac212fb61a1052cfb8e722149e0d95cda67609a304f64a0d07cd86cab21c"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-flash-tts-preview"
    },
    "apiID": "gemini-3.1-flash-tts-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 3.1 Flash TTS Preview",
      "description": "Low-latency speech generation with steerable prompts and expressive audio tags",
      "family": "gemini-tts-flash",
      "releaseDate": "2026-04-15",
      "lastUpdated": "2026-04-15",
      "openWeights": false,
      "capabilities": {
        "attachment": false,
        "reasoning": false,
        "tools": false,
        "temperature": true,
        "input": [
          "text"
        ],
        "output": [
          "audio"
        ]
      },
      "limit": {
        "context": 8192,
        "output": 16384
      },
      "cost": {
        "input": 1,
        "output": 20
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-pro-preview",
      "digest": "255944f8266cf84c08e09bcf938ef7564bd2b4db2452f2658529285ae350f2a3"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-pro-preview"
    },
    "apiID": "gemini-3.1-pro-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 3.1 Pro Preview",
      "description": "Reasoning-first Gemini preview for agentic coding and complex problem solving",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.1-pro-preview-customtools",
      "digest": "c6cc130dde515bf19d3b2402b2948d787cbbc292d60118cfe815340201faff96"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.1-pro-preview-customtools"
    },
    "apiID": "gemini-3.1-pro-preview-customtools",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 3.1 Pro Preview Custom Tools",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.5-flash",
      "digest": "e700176b673c34edede15df12ba6d5bf922fb02d2dd4770005682357446a5a3b"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.5-flash"
    },
    "apiID": "gemini-3.5-flash",
    "format": "google",
    "lifecycle": "deprecated",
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
        "output": 7.5,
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.5-flash-lite",
      "digest": "7ad9b1e43d666d3dc1c95ce361c6382a16a2c982933870e1a568a7a62ebe75d4"
    },
    "local": {
      "provider": "google",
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
        "cache_read": 0.03,
        "input_audio": 0.3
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.5-live-translate-preview",
      "digest": "f48357538f6f3a0b68fec06b88d823d049661e263ae5b57ead4357a87e89e10a"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.5-live-translate-preview"
    },
    "apiID": "gemini-3.5-live-translate-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Gemini 3.5 Live Translate Preview",
      "description": "Low-latency audio-to-audio model for real-time speech translation across 70+ languages",
      "family": "gemini-live-translate",
      "releaseDate": "2026-06-09",
      "lastUpdated": "2026-06-09",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
        "temperature": true,
        "input": [
          "audio"
        ],
        "output": [
          "audio",
          "text"
        ]
      },
      "limit": {
        "context": 16384,
        "output": 16384
      },
      "cost": {
        "input": 3.5,
        "output": 21,
        "input_audio": 3.5,
        "output_audio": 21
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.6-flash",
      "digest": "71401d448e97854ea41022d97b7f6cdbe7ba0b1cf519286ab97c9a073b26ae48"
    },
    "local": {
      "provider": "google",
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
        "input": 1.5,
        "output": 7.5,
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.7-flash",
      "digest": "9b5b2d897ff3c714b7544e34f12c0ac004124a50ca446f20e837508c1d13abf0"
    },
    "local": {
      "provider": "google",
      "id": "gemini-3.7-flash"
    },
    "apiID": "gemini-3.7-flash",
    "format": "google",
    "lifecycle": "deprecated",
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
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.15,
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
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-3.8-flash",
      "digest": "d3e610f489b9efb7b0758352443e78c9cc2dd3c4eb25dddd6f987bcefb243f4d"
    },
    "local": {
      "provider": "google",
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
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.15,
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
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-4-argon",
      "digest": "fdaa1aeae08fef666ec9bb1ae9f9f1d1e5b84539ac4612af3d94379b59fd1a42"
    },
    "local": {
      "provider": "google",
      "id": "gemini-4-argon"
    },
    "apiID": "gemini-4-argon",
    "format": "google",
    "lifecycle": "deprecated",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-4-carbon",
      "digest": "5f8f5dd20ef98fb75d026c5e3a466a27f3494479a25585e380928e1dd5932ddd"
    },
    "local": {
      "provider": "google",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-4-hydrogen",
      "digest": "e1a3abaff02b2be4e2ec4deabd6d5219c6b4519e6f3f3833265dd06e50f5fedb"
    },
    "local": {
      "provider": "google",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-4-neon",
      "digest": "825480199bdfa5a39973afffae1f92084385bf5414654a9f616b143057deb428"
    },
    "local": {
      "provider": "google",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-embedding-001",
      "digest": "a1efdd8180a38d56d9d66cb1b87cfd88c3eb40da499c908ccbfcf7474c746218"
    },
    "local": {
      "provider": "google",
      "id": "gemini-embedding-001"
    },
    "apiID": "gemini-embedding-001",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini Embedding 001",
      "description": "Embedding model for semantic search, retrieval, clustering, and ranking pipelines",
      "family": "gemini-embedding",
      "releaseDate": "2025-07-14",
      "lastUpdated": "2025-07-14",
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
        "context": 2048,
        "output": 1
      },
      "cost": {
        "input": 0.15,
        "output": 0
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-embedding-2",
      "digest": "1f5d7ea03682b5d9b1571d71c48cb15f52ee1704d25aa82a75c7563c501653e3"
    },
    "local": {
      "provider": "google",
      "id": "gemini-embedding-2"
    },
    "apiID": "gemini-embedding-2",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini Embedding 2",
      "description": "Multimodal embedding model mapping text, images, video, audio, and PDFs into a unified embedding space",
      "family": "gemini-embedding",
      "releaseDate": "2026-04-22",
      "lastUpdated": "2026-04-22",
      "openWeights": false,
      "capabilities": {
        "attachment": true,
        "reasoning": false,
        "tools": false,
        "temperature": false,
        "input": [
          "text",
          "image",
          "audio",
          "video",
          "pdf"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 8192,
        "output": 1
      },
      "cost": {
        "input": 0.2,
        "output": 0,
        "input_audio": 6.5
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-flash-latest",
      "digest": "c0c045ab95d202fc368e7f819f8b515906569d0a8663b0125eb84712fb9fc533"
    },
    "local": {
      "provider": "google",
      "id": "gemini-flash-latest"
    },
    "apiID": "gemini-flash-latest",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini Flash Latest",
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
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.15,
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
            "high"
          ]
        }
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-flash-lite-latest",
      "digest": "77afc33ddd7b0040a8e06f15af71f8984f7deb9e047656f2b17eed2252eed63c"
    },
    "local": {
      "provider": "google",
      "id": "gemini-flash-lite-latest"
    },
    "apiID": "gemini-flash-lite-latest",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini Flash-Lite Latest",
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
        "cache_read": 0.03,
        "input_audio": 0.3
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-helium",
      "digest": "f4bf6cac5d59d0bd417cae91edd01f83d9005c7288d89eceafa9b0ff1978d7b6"
    },
    "local": {
      "provider": "google",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemini-pro-latest",
      "digest": "34ea28e0cb352b2bc7a725bf4adb24618d18f3dcfc07a9c695dd39e2d5d863ab"
    },
    "local": {
      "provider": "google",
      "id": "gemini-pro-latest"
    },
    "apiID": "gemini-pro-latest",
    "format": "google",
    "lifecycle": "active",
    "metadata": {
      "name": "Gemini Pro Latest",
      "description": "Reasoning-first Gemini preview for agentic coding and complex problem solving",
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemma-4-26b-a4b-it",
      "digest": "264d6de12966348c1354da935c492ab9c3865ac4247ad4d0820c7f8b888cf368"
    },
    "local": {
      "provider": "google",
      "id": "gemma-4-26b-a4b-it"
    },
    "apiID": "gemma-4-26b-a4b-it",
    "format": "google",
    "lifecycle": "active",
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
          "image"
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/gemma-4-31b-it",
      "digest": "9bb5420d3d70e9a190e35175783d7dddeb3f5f5a48ada49ce0ecf05a4576e499"
    },
    "local": {
      "provider": "google",
      "id": "gemma-4-31b-it"
    },
    "apiID": "gemma-4-31b-it",
    "format": "google",
    "lifecycle": "active",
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
          "image"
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
      ]
    }
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/lyria-3-clip-preview",
      "digest": "c4de6c2b27b1a08c8e84f215d0fd1a49d396a45f5745817cc8877ec582cfad9b"
    },
    "local": {
      "provider": "google",
      "id": "lyria-3-clip-preview"
    },
    "apiID": "lyria-3-clip-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Lyria 3 Clip Preview",
      "description": "Music generation model for short 30-second clips, loops, and previews from text or image prompts",
      "family": "lyria-clip",
      "releaseDate": "2026-03-25",
      "lastUpdated": "2026-03-25",
      "openWeights": false,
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
          "text",
          "audio"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 65536
      }
    },
    "unsupported": {}
  },
  {
    "source": {
      "provider": "google",
      "path": "providers/google/models/lyria-3-pro-preview",
      "digest": "cc84547df53e21453508db1f7a747ccb3310b7f12b3d0bee5a43c3fdb24e84f6"
    },
    "local": {
      "provider": "google",
      "id": "lyria-3-pro-preview"
    },
    "apiID": "lyria-3-pro-preview",
    "format": "google",
    "lifecycle": "beta",
    "metadata": {
      "name": "Lyria 3 Pro Preview",
      "description": "Music generation model for full-length songs from text or images with vocals and structure",
      "family": "lyria-pro",
      "releaseDate": "2026-03-25",
      "lastUpdated": "2026-03-25",
      "openWeights": false,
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
          "text",
          "audio"
        ]
      },
      "limit": {
        "context": 131072,
        "output": 65536
      }
    },
    "unsupported": {}
  }
] as const satisfies ReadonlyArray<GeneratedModel>
