import type { GeneratedModel } from "../../src/normalized.js"

export const models = [
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/deepseek-v4p1-flash",
      "digest": "06be903526a8c68bf9a7531627f30662cc8de3a71103315a77d9dade59a88cec"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash"
    },
    "apiID": "accounts/fireworks/models/deepseek-v4p1-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash",
      "description": "DeepSeek V4.1 Flash model for reasoning and agentic coding",
      "family": "deepseek-flash",
      "releaseDate": "2026-09-10",
      "lastUpdated": "2026-09-10",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.006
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.375,
            "output": 1.5,
            "cache_read": 0.0075
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/deepseek-v4p1-flash-1017",
      "digest": "07e3c14a8d740a05c1975946ef4292b25b86d144e42b8c223fd1abcd8473aec4"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017"
    },
    "apiID": "accounts/fireworks/models/deepseek-v4p1-flash-1017",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.006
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.375,
            "output": 1.5,
            "cache_read": 0.0075
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/deepseek-v4p1-flash-1214",
      "digest": "6d8258775b5dec70fe1ff84b96f3f3bd9468ee730ff2c0c1667f25f9b2f99146"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214"
    },
    "apiID": "accounts/fireworks/models/deepseek-v4p1-flash-1214",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.003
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.1875,
            "output": 0.75,
            "cache_read": 0.00375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/ember-1",
      "digest": "aadf82a173611100f50765221cee21fc49911bf4971f8b448413f6b593a6f1db"
    },
    "local": {
      "provider": "fireworks",
      "id": "ember-1"
    },
    "apiID": "accounts/fireworks/models/ember-1",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Ember-1",
      "description": "Specialized model from Fireworks built on Kimi K3, producing shorter reasoning traces with approximately 40% fewer tokens while maintaining comparable quality",
      "family": "ember",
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
        "input": 3,
        "output": 15,
        "cache_read": 0.3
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3.75,
            "output": 18.75,
            "cache_read": 0.375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/glm-5p3",
      "digest": "0d510e485d4995117d810e5367f3f477ff67aa4bf65e495f46e50276b2ec896b"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3"
    },
    "apiID": "accounts/fireworks/models/glm-5p3",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3",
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
        "context": 1048573,
        "output": 262144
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
            "low",
            "high",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 1.75,
            "output": 5.5,
            "cache_read": 0.325
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/glm-5p3-flash",
      "digest": "f7a4c71507806a15262b0ed9c68c1efe5eaea40fe877d7d7321f0f82353e5e17"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash"
    },
    "apiID": "accounts/fireworks/models/glm-5p3-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flash",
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
        "context": 1048573,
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.1875,
            "output": 0.625,
            "cache_read": 0.0375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/glm-5p4",
      "digest": "b15bf7abc62dd237875498359fd035628d373516e0bac66bf8fd4ba05a351a6f"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p4"
    },
    "apiID": "accounts/fireworks/models/glm-5p4",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM-5.4",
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
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048573,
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
            "low",
            "high",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 1.75,
            "output": 5.5,
            "cache_read": 0.325
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/hy4-flash",
      "digest": "f5904a7cb07e447b29250d69a50e362b3a59d8a5aa265d323637b7f88dd658c4"
    },
    "local": {
      "provider": "fireworks",
      "id": "hy4-flash"
    },
    "apiID": "accounts/fireworks/models/hy4-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Hy4 flash",
      "description": "Tencent's lower-cost Hy4 tier for everyday agent and productivity tasks, with image understanding and a 1M-token context window.",
      "family": "hy-flash",
      "releaseDate": "2026-11-16",
      "lastUpdated": "2026-11-16",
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
        "output": 65536
      },
      "cost": {
        "input": 0.07,
        "output": 0.281,
        "cache_read": 0.003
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
        },
        {
          "type": "budget_tokens"
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.0875,
            "output": 0.35125,
            "cache_read": 0.00375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/hy4p1-flash",
      "digest": "e2d205695a6847681474319a9fc3840e29dcf01e6f4244f11b3d205589570125"
    },
    "local": {
      "provider": "fireworks",
      "id": "hy4p1-flash"
    },
    "apiID": "accounts/fireworks/models/hy4p1-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Hy4.1 flash",
      "description": "Tencent's updated 220B-parameter (12B active) multimodal MoE model in the Hy flash line, with scaled-up post-training for knowledge work, frontend development, and computer use, image understanding, and a 1M-token context window.",
      "family": "hy-flash",
      "releaseDate": "2026-12-24",
      "lastUpdated": "2026-12-24",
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
        "context": 524283,
        "output": 65536
      },
      "cost": {
        "input": 0.07,
        "output": 0.281,
        "cache_read": 0.003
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
        },
        {
          "type": "budget_tokens"
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.0875,
            "output": 0.35125,
            "cache_read": 0.00375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/inkling-2-mini",
      "digest": "d09fdc13a5c2caa9fe4ed208829af8fc1aa9f8a0b9703d3cd666b28d0edbb1e4"
    },
    "local": {
      "provider": "fireworks",
      "id": "inkling-2-mini"
    },
    "apiID": "accounts/fireworks/models/inkling-2-mini",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Inkling 2 Mini",
      "description": "Looped MoE reasoning model (26.4B total, 5.4B active with looping) for agentic coding, vision, and knowledge work",
      "family": "inkling-mini",
      "releaseDate": "2026-11-20",
      "lastUpdated": "2026-11-20",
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
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.15,
        "output": 0.5,
        "cache_read": 0.015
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.1875,
            "output": 0.625,
            "cache_read": 0.01875
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/inkling-2-small",
      "digest": "0a6dfb4bf27595634ff03d80f9f1a9150dae9ba173a62403be088ac6e7f4d5df"
    },
    "local": {
      "provider": "fireworks",
      "id": "inkling-2-small"
    },
    "apiID": "accounts/fireworks/models/inkling-2-small",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Inkling 2 Small",
      "description": "Multimodal MoE reasoning model (594B total, 17B active) for agentic coding, vision, and knowledge work",
      "family": "inkling-small",
      "releaseDate": "2026-11-05",
      "lastUpdated": "2026-11-12",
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
        "context": 1048576,
        "output": 262144
      },
      "cost": {
        "input": 0.3,
        "output": 1,
        "cache_read": 0.03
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
            "xhigh",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.375,
            "output": 1.25,
            "cache_read": 0.0375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/kimi-k3",
      "digest": "3f9eff58f475a4db1e4dac9dd8268839088d2408cad3e88a4b771ae144690025"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3"
    },
    "apiID": "accounts/fireworks/models/kimi-k3",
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
        "input": 3,
        "output": 15,
        "cache_read": 0.3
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3.75,
            "output": 18.75,
            "cache_read": 0.375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/kimi-k3p1-pro",
      "digest": "94fe39b73c1cc9ef03a1bd5ba972f6066aeeeb04f59f642ffae3c99661f0c3bc"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3p1-pro"
    },
    "apiID": "accounts/fireworks/models/kimi-k3p1-pro",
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
        "input": 2,
        "output": 10,
        "cache_read": 0.2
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3,
            "output": 15,
            "cache_read": 0.3
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/minimax-m3",
      "digest": "047281d671154319f96ba8adaa6b794c5a59fba01c71032d65f8dc8731b22868"
    },
    "local": {
      "provider": "fireworks",
      "id": "minimax-m3"
    },
    "apiID": "accounts/fireworks/models/minimax-m3",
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
        "context": 512000,
        "output": 512000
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
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.45,
            "output": 1.8,
            "cache_read": 0.09
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/minimax-m3p1-flash",
      "digest": "3e52259816cb6c9fff94da7c8dc1ee321383c18dce1c9a3202b12378e2db6634"
    },
    "local": {
      "provider": "fireworks",
      "id": "minimax-m3p1-flash"
    },
    "apiID": "accounts/fireworks/models/minimax-m3p1-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax-M3.1-Flash",
      "description": "Frontier multimodal coding model with 1M context window and tunable thinking depth",
      "family": "minimax-m-flash",
      "releaseDate": "2026-10-19",
      "lastUpdated": "2026-10-19",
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
        "context": 1048576,
        "output": 524288
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.015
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
        "priority": {
          "cost": {
            "input": 0.225,
            "output": 0.9,
            "cache_read": 0.0225
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/minimax-m4",
      "digest": "5cce9e512426f6765455acb6fdd523553bfc22ed06c3cd37ed94e3c31438a3b5"
    },
    "local": {
      "provider": "fireworks",
      "id": "minimax-m4"
    },
    "apiID": "accounts/fireworks/models/minimax-m4",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax-M4",
      "description": "MiniMax flagship natively multimodal model for long-horizon coding and agentic tasks",
      "family": "minimax-m",
      "releaseDate": "2026-12-03",
      "lastUpdated": "2026-12-03",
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
        "context": 1048576,
        "output": 262144
      },
      "cost": {
        "input": 0.8,
        "output": 3.1,
        "cache_read": 0.05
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
        "priority": {
          "cost": {
            "input": 1.2,
            "output": 4.65,
            "cache_read": 0.075
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/muse-spark-open",
      "digest": "a6ae30565ce6390c6bfa8f9e647207ee5eb227550e42934d2b3c115a13e6a0f7"
    },
    "local": {
      "provider": "fireworks",
      "id": "muse-spark-open"
    },
    "apiID": "accounts/fireworks/models/muse-spark-open",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Spark Open",
      "description": "Muse Spark Open is an 816B total / 42B active open-weight multimodal reasoning model from Meta for coding and long-horizon agentic work, with 1M-token context.",
      "family": "muse-spark",
      "releaseDate": "2026-10-15",
      "lastUpdated": "2026-10-15",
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
            "low",
            "medium",
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 1.875,
            "output": 6.375,
            "cache_read": 0.225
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
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/nemotron-3-ultra-nvfp4",
      "digest": "c51d91fc0c9e72b9f36a4996bda9b279c508eb910e9c5c1eef941c2f1818e8ce"
    },
    "local": {
      "provider": "fireworks",
      "id": "nemotron-3-ultra-nvfp4"
    },
    "apiID": "accounts/fireworks/models/nemotron-3-ultra-nvfp4",
    "format": "oa-compat",
    "lifecycle": "beta",
    "metadata": {
      "name": "Nemotron 3 Ultra 550B A55B",
      "description": "Largest Nemotron 3 model for maximum open-weight reasoning and agent accuracy",
      "family": "nemotron-ultra",
      "releaseDate": "2026-06-04",
      "lastUpdated": "2026-06-04",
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
        "output": 128000
      },
      "cost": {
        "input": 0.6,
        "output": 2.4,
        "cache_read": 0.12
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "medium",
            "high"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.75,
            "output": 3,
            "cache_read": 0.15
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b",
      "digest": "294f0cb31aa4ece91d7e25d6b7a039eeb65144ddd0804e1954b6972cb2a14181"
    },
    "local": {
      "provider": "fireworks",
      "id": "nemotron-lightning-3p5-30b-a3b"
    },
    "apiID": "accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Nemotron 3.5 Lightning 30B A3B",
      "description": "Fast NVIDIA Nemotron MoE for reliable agentic tasks across enterprise workloads",
      "family": "nemotron-lightning",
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
        "input": 0.05,
        "output": 0.2,
        "cache_read": 0.01
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "toggle"
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.0625,
            "output": 0.25,
            "cache_read": 0.0125
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/qwen3p8-2p4t-a95b",
      "digest": "74305e26720a4996d9a3131b4f5f59e09261c45430cc928b7d4b256423113fac"
    },
    "local": {
      "provider": "fireworks",
      "id": "qwen3p8-2p4t-a95b"
    },
    "apiID": "accounts/fireworks/models/qwen3p8-2p4t-a95b",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen3.8 2.4T A95B",
      "description": "Open-weight sparse MoE (2.4T total, 95B active), the open-weight twin of Qwen3.8 Max for coding, research, complex reasoning, and agentic workflows",
      "family": "qwen",
      "releaseDate": "2026-08-12",
      "lastUpdated": "2026-08-12",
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
        "input": 2,
        "output": 6,
        "cache_read": 0.25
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/qwen3p8-max",
      "digest": "0c64f5124a9c43514b7ad674b3e32049ce0a1edbede7fe346442ad0bc3e3e789"
    },
    "local": {
      "provider": "fireworks",
      "id": "qwen3p8-max"
    },
    "apiID": "accounts/fireworks/models/qwen3p8-max",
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
        "output": 131072
      },
      "cost": {
        "input": 2,
        "output": 6,
        "cache_read": 0.25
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3,
            "output": 9,
            "cache_read": 0.375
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
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/qwen4-max",
      "digest": "7cbea169bba113d8141ebf765aee73bab96b1990e24ec776624859bb9113adeb"
    },
    "local": {
      "provider": "fireworks",
      "id": "qwen4-max"
    },
    "apiID": "accounts/fireworks/models/qwen4-max",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen4 Max",
      "description": "Flagship multimodal model for coding, office productivity, frontend design, and complex agentic tasks",
      "family": "qwen-max",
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
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 1.5,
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
            "high",
            "xhigh"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 1.875,
            "output": 5.625,
            "cache_read": 0.09375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/ultramarine-1-flash",
      "digest": "9d9f8301a3bb4293da82f7b65b9fc849476d3f82ea2bf2663d29d93df7076280"
    },
    "local": {
      "provider": "fireworks",
      "id": "ultramarine-1-flash"
    },
    "apiID": "accounts/fireworks/models/ultramarine-1-flash",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Ultramarine 1 Flash",
      "description": "Paper Instruments' agentic model for professional knowledge work, RL-trained on GLM-5.3 Flash",
      "family": "ultramarine",
      "releaseDate": "2026-11-12",
      "lastUpdated": "2026-11-12",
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.1875,
            "output": 0.625,
            "cache_read": 0.0375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/models/ultramarine-1-flash-us",
      "digest": "227f0065dbba0c918805ac8b74ee50a3fe895ea2086eb55c38b75e6106b934e2"
    },
    "local": {
      "provider": "fireworks",
      "id": "ultramarine-1-flash-us"
    },
    "apiID": "accounts/fireworks/models/ultramarine-1-flash-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Ultramarine 1 Flash (legacy -us ID)",
      "description": "Paper Instruments' agentic model for professional knowledge work, RL-trained on GLM-5.3 Flash",
      "family": "ultramarine",
      "releaseDate": "2026-11-12",
      "lastUpdated": "2026-11-12",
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.1875,
            "output": 0.625,
            "cache_read": 0.0375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-flash-latest",
      "digest": "5e87d1f9f0df11d7a3464a342dff52a6003a18f2990c2f9be8a87cc9cb82b22b"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-flash-latest"
    },
    "apiID": "accounts/fireworks/routers/deepseek-flash-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek Flash Latest",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.3,
        "output": 1.2,
        "cache_read": 0.006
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.375,
            "output": 1.5,
            "cache_read": 0.0075
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1017-flex",
      "digest": "889c9d55af65d6c85350856187cbe0fd37650b094dad2af1b5a66474825686eb"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017-flex"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1017-flex",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017 Flex",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.003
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1017-flex-spot",
      "digest": "1e206980721a92ddd7829b2a7fc7f870ecb19d4691fa11c89008e4c487b2e3f8"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017-flex-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1017-flex-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017 Flex Spot",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.075,
        "output": 0.3,
        "cache_read": 0.0015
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1017-spot",
      "digest": "468d85b02e10d93bb31b8636261113b95c1a30738464b7873ddc1e08e05948a4"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1017-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017 Spot",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.003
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast",
      "digest": "67d9932966c22e7f79191efaea882a39df4152a30ebf96fc0ff7fba718288301"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017-ultrafast"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017 Ultra-fast",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1017-us",
      "digest": "a8dcf38169c99e30e7b7f171c331a90e6ca76d45c4bfda5a173dcd3060888148"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017-us"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1017-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017 (US)",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.45,
        "output": 1.8,
        "cache_read": 0.009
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.5625,
            "output": 2.25,
            "cache_read": 0.01125
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1017-us-spot",
      "digest": "b98907ddb8089f53afe1aa6af7fe23b18a60562634e185233eb995b1b851374e"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1017-us-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1017-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1017 Spot (US)",
      "description": "October 17 update of DeepSeek V4.1 Flash with improved reasoning, coding, agentic tasks, and visual understanding",
      "family": "deepseek-flash",
      "releaseDate": "2026-10-17",
      "lastUpdated": "2026-10-17",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.225,
        "output": 0.9,
        "cache_read": 0.0045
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
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1214-flex",
      "digest": "22bdb8ea00c7b71423d68323b0500893e59f91627ae60c1cc6677fdba8d9de31"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214-flex"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1214-flex",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Flex",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.075,
        "output": 0.6,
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1214-flex-spot",
      "digest": "f6574e19e919b655bb476313cce7b68fd8970d8a558a92290a86ceb618ed358d"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214-flex-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1214-flex-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Flex Spot",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.0375,
        "output": 0.3,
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1214-spot",
      "digest": "6f041ec3d9aabbb383482dd4d4aa6b6c57a0f9bfecc892b39372f21700070ca4"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1214-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Spot",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.075,
        "output": 0.3,
        "cache_read": 0.0015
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1214-ultrafast",
      "digest": "168818e9758af7cfc11be8f9fddeaa29e61495fd5feccf6fef7d10c9664cafbf"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214-ultrafast"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1214-ultrafast",
    "format": "oa-compat",
    "lifecycle": "beta",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Ultra-fast",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.375,
        "output": 1.5,
        "cache_read": 0.0075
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1214-us",
      "digest": "80b175dcd5da93dd2b399432d2cee4ef6a039c9444fd9d6b5f0ffc129431304d"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214-us"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1214-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 (US)",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.1875,
        "output": 0.75,
        "cache_read": 0.00375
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.234375,
            "output": 0.9375,
            "cache_read": 0.0046875
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-1214-us-spot",
      "digest": "b4879f2509e26995b28db4a7849d609e1621ce2424b42f246e8f5713776a2a5b"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-1214-us-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-1214-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash 1214 Spot (US)",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.09375,
        "output": 0.375,
        "cache_read": 0.001875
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
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-spot",
      "digest": "dd34aa1fea77d745863fa06348e287c42d9a679e719d84ce7ae475dfe9af2b5f"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash Spot",
      "description": "DeepSeek V4.1 Flash model for reasoning and agentic coding",
      "family": "deepseek-flash",
      "releaseDate": "2026-09-10",
      "lastUpdated": "2026-09-10",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.15,
        "output": 0.6,
        "cache_read": 0.003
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-us",
      "digest": "ae1185625e442e7aeb51f8064fba5be29bc847d6822f53d5f6084aa68440b1f6"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-us"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash (US)",
      "description": "DeepSeek V4.1 Flash model for reasoning and agentic coding",
      "family": "deepseek-flash",
      "releaseDate": "2026-09-10",
      "lastUpdated": "2026-09-10",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.45,
        "output": 1.8,
        "cache_read": 0.009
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.5625,
            "output": 2.25,
            "cache_read": 0.01125
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/deepseek-v4p1-flash-us-spot",
      "digest": "6a3de33689883804aafbf9dfe705c48092f3e700f56ae8e6e01629d50e55b1ec"
    },
    "local": {
      "provider": "fireworks",
      "id": "deepseek-v4p1-flash-us-spot"
    },
    "apiID": "accounts/fireworks/routers/deepseek-v4p1-flash-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "DeepSeek V4.1 Flash Spot (US)",
      "description": "DeepSeek V4.1 Flash model for reasoning and agentic coding",
      "family": "deepseek-flash",
      "releaseDate": "2026-09-10",
      "lastUpdated": "2026-09-10",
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
        "context": 1048576,
        "output": 384000
      },
      "cost": {
        "input": 0.225,
        "output": 0.9,
        "cache_read": 0.0045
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
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/ember-1-spot",
      "digest": "8a7cd46da85c70831bdcf03425164e7fc7fcf68c642e13589b6862e78df62ed1"
    },
    "local": {
      "provider": "fireworks",
      "id": "ember-1-spot"
    },
    "apiID": "accounts/fireworks/routers/ember-1-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Ember-1 Spot",
      "description": "Specialized model from Fireworks built on Kimi K3, producing shorter reasoning traces with approximately 40% fewer tokens while maintaining comparable quality",
      "family": "ember",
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
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.15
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-fast",
      "digest": "1323fcd8bdee78b0e0ea8bcfd13e0580257c1feea46309cc715601beef6f3467"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-fast"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-fast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Fast",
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
        "context": 1048572,
        "output": 262144
      },
      "cost": {
        "input": 2.1,
        "output": 6.6,
        "cache_read": 0.39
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flash-flex",
      "digest": "f9297bbca619f80e77436d0a480dc50b4a3be9a80b8bb96ecae2a75aca237b2a"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash-flex"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flash-flex",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flash Flex",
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
        "context": 1048573,
        "output": 131072
      },
      "cost": {
        "input": 0.075,
        "output": 0.25,
        "cache_read": 0.015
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flash-flex-spot",
      "digest": "1c0b1019b52f9a927686873e91e89df6b9d94f526fa2ab91a48bc13bfa9f2ef2"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash-flex-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flash-flex-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flash Flex Spot",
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
        "context": 1048573,
        "output": 131072
      },
      "cost": {
        "input": 0.0375,
        "output": 0.125,
        "cache_read": 0.0075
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flash-spot",
      "digest": "2df65881e7fe07e1e62a03f21d143feb6ce671e37b44756cfd3b92f973e4bebb"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flash-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flash Spot",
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
        "context": 1048573,
        "output": 131072
      },
      "cost": {
        "input": 0.075,
        "output": 0.25,
        "cache_read": 0.015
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flash-ultrafast",
      "digest": "87725c14d5eac36435f4d4238728b4c1986174ddcbfcff3c33173055a94f5982"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash-ultrafast"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flash-ultrafast",
    "format": "oa-compat",
    "lifecycle": "beta",
    "metadata": {
      "name": "GLM 5.3 Flash Ultra-fast",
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
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0.375,
        "output": 1.25,
        "cache_read": 0.075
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flash-us",
      "digest": "f305ce26f72624ca9a386145f00c00c9a1949251f297954b76bb86eb860ab5f0"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash-us"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flash-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flash (US)",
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
        "context": 1048573,
        "output": 131072
      },
      "cost": {
        "input": 0.225,
        "output": 0.75,
        "cache_read": 0.045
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.28125,
            "output": 0.9375,
            "cache_read": 0.05625
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flash-us-spot",
      "digest": "4be6dadb420858c970ae130cbddf8297b954122a0f32075f792f7d0489e0e767"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flash-us-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flash-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flash Spot (US)",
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
        "context": 1048573,
        "output": 131072
      },
      "cost": {
        "input": 0.1125,
        "output": 0.375,
        "cache_read": 0.0225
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
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flex",
      "digest": "edff1aaf5271f521fd6a50fec454a50f26d89959acb2cb4b54989b09f4c7b10b"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flex"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flex",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flex",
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
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 0.7,
        "output": 2.2,
        "cache_read": 0.13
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-flex-spot",
      "digest": "bfba6de642b9a8c9948a574d480c150691910987f024edf2f2c572df662ea970"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-flex-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-flex-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Flex Spot",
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
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 0.35,
        "output": 1.1,
        "cache_read": 0.065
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-spot",
      "digest": "ae740dc0b21d14bc0182e683b7d220d4b85462ba85e3448c9f29f6cbae8a87e5"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Spot",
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
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 0.7,
        "output": 2.2,
        "cache_read": 0.13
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-us",
      "digest": "49aa164cd2aa59b6e783b6e03cbbfde8cc834a816a6142cb6bd68c465ac4ccf8"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-us"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 (US)",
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
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 2.1,
        "output": 6.6,
        "cache_read": 0.39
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 2.625,
            "output": 8.25,
            "cache_read": 0.4875
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p3-us-spot",
      "digest": "18886464c5c3e68c8014273bf2befa8fb999b3f698d8aa1324a59cc065667e9c"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p3-us-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p3-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Spot (US)",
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
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 1.05,
        "output": 3.3,
        "cache_read": 0.195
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
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-5p4-spot",
      "digest": "968612774f058d355d8f5e7928784d13dd292986f2a89e057ed45b15a570a1de"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-5p4-spot"
    },
    "apiID": "accounts/fireworks/routers/glm-5p4-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM-5.4 Spot",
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
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048573,
        "output": 131072
      },
      "cost": {
        "input": 0.7,
        "output": 2.2,
        "cache_read": 0.13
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-fast-latest",
      "digest": "10cfcfe57f0dc8fe8aab101296fa6e2ab7fd1376f6fbbff0062425464804c8b2"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-fast-latest"
    },
    "apiID": "accounts/fireworks/routers/glm-fast-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM 5.3 Fast (Latest)",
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
        "context": 1048572,
        "output": 262144
      },
      "cost": {
        "input": 2.1,
        "output": 6.6,
        "cache_read": 0.39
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-flash-latest",
      "digest": "efb2c4168821e9403964e3efe81cc888b90d7390ff6fe03dd895583033cd5ca8"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-flash-latest"
    },
    "apiID": "accounts/fireworks/routers/glm-flash-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM Flash Latest (GLM 5.3 Flash)",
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
        "context": 1048573,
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
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.1875,
            "output": 0.625,
            "cache_read": 0.0375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/glm-latest",
      "digest": "94a4830623a7f20f5676ab2d72b4f584c7dd377a482a664b0e72fe75c2d26c9e"
    },
    "local": {
      "provider": "fireworks",
      "id": "glm-latest"
    },
    "apiID": "accounts/fireworks/routers/glm-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "GLM Latest",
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
        "context": 1048573,
        "output": 262144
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
            "low",
            "high",
            "max"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 1.75,
            "output": 5.5,
            "cache_read": 0.325
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/hy4-flash-spot",
      "digest": "598f818d45a0f1bf32a38367ab1bfd538094f785c86594f19f8e54bc54aa445d"
    },
    "local": {
      "provider": "fireworks",
      "id": "hy4-flash-spot"
    },
    "apiID": "accounts/fireworks/routers/hy4-flash-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Hy4 flash Spot",
      "description": "Tencent's lower-cost Hy4 tier for everyday agent and productivity tasks, with image understanding and a 1M-token context window.",
      "family": "hy-flash",
      "releaseDate": "2026-11-16",
      "lastUpdated": "2026-11-16",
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
        "output": 65536
      },
      "cost": {
        "input": 0.035,
        "output": 0.1405,
        "cache_read": 0.0015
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
        },
        {
          "type": "budget_tokens"
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/inkling-2-mini-spot",
      "digest": "26da00099e1a529d62d93db2822f6553a02ab23bb277bf89bfdb1cd0e24e6474"
    },
    "local": {
      "provider": "fireworks",
      "id": "inkling-2-mini-spot"
    },
    "apiID": "accounts/fireworks/routers/inkling-2-mini-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Inkling 2 Mini Spot",
      "description": "Looped MoE reasoning model (26.4B total, 5.4B active with looping) for agentic coding, vision, and knowledge work",
      "family": "inkling-mini",
      "releaseDate": "2026-11-20",
      "lastUpdated": "2026-11-20",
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
        "context": 1048576,
        "output": 65536
      },
      "cost": {
        "input": 0.075,
        "output": 0.25,
        "cache_read": 0.0075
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-fast-latest",
      "digest": "f41f53123b688bdc2ee0322d2d938dbf6eebc3a97e9c6ac640daec6272b7dd29"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-fast-latest"
    },
    "apiID": "accounts/fireworks/routers/kimi-fast-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi Fast Latest",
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
        "output": 1048576
      },
      "cost": {
        "input": 4.5,
        "output": 22.5,
        "cache_read": 0.45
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3-fast",
      "digest": "bfc5be850a8e7fc0d097234684c7c27bd0bf20201e74b570a71166121257fdf9"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3-fast"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3-fast",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3 Fast",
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
        "output": 1048576
      },
      "cost": {
        "input": 4.5,
        "output": 22.5,
        "cache_read": 0.45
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3-spot",
      "digest": "eeb4cbb6583561de387d538dd24153822684472ef198f789b017151a8233ef94"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3-spot"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3 Spot",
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
        "output": 1048576
      },
      "cost": {
        "input": 1.5,
        "output": 7.5,
        "cache_read": 0.15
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3-us",
      "digest": "28a63d96d542018bd55b58daab2ee8ca70d52cb15d726890c9c368e5d6a346b9"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3-us"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3-us",
    "format": "oa-compat",
    "lifecycle": "active",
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
        "output": 1048576
      },
      "cost": {
        "input": 4.5,
        "output": 22.5,
        "cache_read": 0.45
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 5.625,
            "output": 28.125,
            "cache_read": 0.5625
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3-us-spot",
      "digest": "a93c1e6484703c86af7ad39b97d0963ad11eb4797ea301ac4818e80e9e3c191c"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3-us-spot"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3 Spot (US)",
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
        "output": 1048576
      },
      "cost": {
        "input": 2.25,
        "output": 11.25,
        "cache_read": 0.225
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3p1-pro-spot",
      "digest": "6486cfb84037c5edcf2d316b71485a14464592399336ac1394e8177e81bdb6a8"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3p1-pro-spot"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3p1-pro-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3.1 Pro Spot",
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
        "input": 1,
        "output": 5,
        "cache_read": 0.1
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3p1-pro-ultrafast",
      "digest": "32dea574f0b9657be9b3fa016aec7a1424f9dade44313fab71fbc02efa807df3"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3p1-pro-ultrafast"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3p1-pro-ultrafast",
    "format": "oa-compat",
    "lifecycle": "beta",
    "metadata": {
      "name": "Kimi K3.1 Pro Ultra-fast",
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
        "input": 5,
        "output": 25,
        "cache_read": 0.5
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3p1-pro-us",
      "digest": "f56c880681aa4c7018d3a1b8306043909181b904b529b65e7fa758ac925726d5"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3p1-pro-us"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3p1-pro-us",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3.1 Pro (US)",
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
        "input": 2.5,
        "output": 12.5,
        "cache_read": 0.25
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3.75,
            "output": 18.75,
            "cache_read": 0.375
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-k3p1-pro-us-spot",
      "digest": "4406f6a92ac43ac085dd15d2c6f27e00229d1781f94c1d726e890939f3d81b4c"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-k3p1-pro-us-spot"
    },
    "apiID": "accounts/fireworks/routers/kimi-k3p1-pro-us-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi K3.1 Pro Spot (US)",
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
        "input": 1.25,
        "output": 6.25,
        "cache_read": 0.125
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
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      },
      "sourceProviderOptions": {
        "api": "https://us.api.fireworks.ai/inference/v1"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/kimi-latest",
      "digest": "588c503438451f3d70f7bd49bd8c7a9dfbc48adbca8c781a2e60b169114e1de3"
    },
    "local": {
      "provider": "fireworks",
      "id": "kimi-latest"
    },
    "apiID": "accounts/fireworks/routers/kimi-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Kimi Latest (Kimi K3.1 Pro)",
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
        "input": 2,
        "output": 10,
        "cache_read": 0.2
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3,
            "output": 15,
            "cache_read": 0.3
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/minimax-latest",
      "digest": "a89e89e9c3d2033e4c76ae87cb53a2d691492b6e014faa284e0d89465baeafc2"
    },
    "local": {
      "provider": "fireworks",
      "id": "minimax-latest"
    },
    "apiID": "accounts/fireworks/routers/minimax-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax Latest",
      "description": "MiniMax multimodal model for long-context coding, perception, and agent planning",
      "family": "minimax-m",
      "releaseDate": "2026-06-01",
      "lastUpdated": "2026-06-01",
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
        "context": 512000,
        "output": 512000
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
          "type": "effort",
          "values": [
            "low",
            "medium",
            "high"
          ]
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 0.45,
            "output": 1.8,
            "cache_read": 0.09
          },
          "provider": {
            "body": {
              "service_tier": "priority"
            }
          }
        }
      },
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/minimax-m3p1-flash-spot",
      "digest": "e0f4d9b1a96ab296db30c7de2c251a8f909312cbad9e0390b4622d666639b9bf"
    },
    "local": {
      "provider": "fireworks",
      "id": "minimax-m3p1-flash-spot"
    },
    "apiID": "accounts/fireworks/routers/minimax-m3p1-flash-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "MiniMax-M3.1-Flash Spot",
      "description": "Frontier multimodal coding model with 1M context window and tunable thinking depth",
      "family": "minimax-m-flash",
      "releaseDate": "2026-10-19",
      "lastUpdated": "2026-10-19",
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
        "context": 1048576,
        "output": 524288
      },
      "cost": {
        "input": 0.075,
        "output": 0.3,
        "cache_read": 0.0075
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/muse-spark-open-spot",
      "digest": "cb65c74a06da1271a7f545097a1ef23adab14d6c6575aaecb4e9b1fc95798146"
    },
    "local": {
      "provider": "fireworks",
      "id": "muse-spark-open-spot"
    },
    "apiID": "accounts/fireworks/routers/muse-spark-open-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Muse Spark Open Spot",
      "description": "Muse Spark Open is an 816B total / 42B active open-weight multimodal reasoning model from Meta for coding and long-horizon agentic work, with 1M-token context.",
      "family": "muse-spark",
      "releaseDate": "2026-10-15",
      "lastUpdated": "2026-10-15",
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
        "context": 1048576,
        "output": 131072
      },
      "cost": {
        "input": 0.625,
        "output": 2.125,
        "cache_read": 0.075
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
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/nemotron-3-ultra-nvfp4-spot",
      "digest": "4d8e44c5d94c043856ae5f1593932a116d2c43d6a773aa209598495636b520d6"
    },
    "local": {
      "provider": "fireworks",
      "id": "nemotron-3-ultra-nvfp4-spot"
    },
    "apiID": "accounts/fireworks/routers/nemotron-3-ultra-nvfp4-spot",
    "format": "oa-compat",
    "lifecycle": "beta",
    "metadata": {
      "name": "Nemotron 3 Ultra 550B A55B Spot",
      "description": "Largest Nemotron 3 model for maximum open-weight reasoning and agent accuracy",
      "family": "nemotron-ultra",
      "releaseDate": "2026-06-04",
      "lastUpdated": "2026-06-04",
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
          "type": "effort",
          "values": [
            "none",
            "medium",
            "high"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/nemotron-lightning-3p5-30b-a3b-spot",
      "digest": "d91d85ea8e6f255fbd573d6b186a6109b864d01a1654e684992cde386034f9e8"
    },
    "local": {
      "provider": "fireworks",
      "id": "nemotron-lightning-3p5-30b-a3b-spot"
    },
    "apiID": "accounts/fireworks/routers/nemotron-lightning-3p5-30b-a3b-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Nemotron 3.5 Lightning 30B A3B Spot",
      "description": "Fast NVIDIA Nemotron MoE for reliable agentic tasks across enterprise workloads",
      "family": "nemotron-lightning",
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
        "input": 0.025,
        "output": 0.1,
        "cache_read": 0.005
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
      }
    }
  },
  {
    "source": {
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/qwen-max-latest",
      "digest": "7cef4e5e45b3944819253c4954f628d3a8e80d2c7e5e76d8f62533d895033f54"
    },
    "local": {
      "provider": "fireworks",
      "id": "qwen-max-latest"
    },
    "apiID": "accounts/fireworks/routers/qwen-max-latest",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen Max Latest (Qwen3.8 Max)",
      "description": "2.4-trillion-parameter MoE flagship for coding, professional work, multimodal understanding, and long-horizon agentic workflows",
      "family": "qwen-max",
      "releaseDate": "2026-08-03",
      "lastUpdated": "2026-08-03",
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
        "context": 262144,
        "output": 131072
      },
      "cost": {
        "input": 2,
        "output": 6,
        "cache_read": 0.25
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
        }
      ],
      "experimentalModes": {
        "priority": {
          "cost": {
            "input": 3,
            "output": 9,
            "cache_read": 0.375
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
      "provider": "fireworks-ai",
      "path": "providers/fireworks-ai/models/accounts/fireworks/routers/qwen4-max-spot",
      "digest": "037bb3ed3c682b8dd44d7a35cb361bad2233aa4c0e5458990f0ee660ca7f45df"
    },
    "local": {
      "provider": "fireworks",
      "id": "qwen4-max-spot"
    },
    "apiID": "accounts/fireworks/routers/qwen4-max-spot",
    "format": "oa-compat",
    "lifecycle": "active",
    "metadata": {
      "name": "Qwen4 Max Spot",
      "description": "Flagship multimodal model for coding, office productivity, frontend design, and complex agentic tasks",
      "family": "qwen-max",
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
          "image"
        ],
        "output": [
          "text"
        ]
      },
      "limit": {
        "context": 1048573,
        "output": 262144
      },
      "cost": {
        "input": 0.75,
        "output": 2.25,
        "cache_read": 0.0375
      }
    },
    "unsupported": {
      "reasoningOptions": [
        {
          "type": "effort",
          "values": [
            "none",
            "low",
            "high",
            "xhigh"
          ]
        }
      ],
      "interleaved": {
        "field": "reasoning_content"
      }
    }
  }
] as const satisfies ReadonlyArray<GeneratedModel>
