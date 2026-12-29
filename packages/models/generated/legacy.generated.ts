export const legacyModels = [
  {
    "provider": "anthropic",
    "sourceID": "claude-opus-4-1",
    "id": "claude-opus-4-1",
    "disposition": "tombstone",
    "previous": {
      "provenance": {
        "kind": "local-baseline",
        "inspectedCommit": "f308ffac2b71fd1eb026cad1cb26b230eb13c632"
      },
      "apiID": "claude-opus-4-1",
      "metadata": {
        "name": "Claude Opus 4.1 (latest)",
        "description": "Flagship Claude model for deep reasoning, coding, and long-horizon agents",
        "family": "claude-opus",
        "releaseDate": "2025-08-05",
        "lastUpdated": "2025-08-05",
        "openWeights": false,
        "capabilities": {
          "temperature": true,
          "reasoning": true,
          "attachment": true,
          "tools": true,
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
          "cache": {
            "read": 1.5,
            "write": 18.75
          }
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "chatgpt-image-latest",
    "id": "chatgpt-image-latest",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/chatgpt-image-latest",
        "digest": "e75e1a6aebc003805eb0ffbf453add685244c5cdeb6c606a5a04e5dea6cefa79"
      },
      "apiID": "chatgpt-image-latest",
      "metadata": {
        "name": "chatgpt-image-latest",
        "description": "Image model for prompt-driven generation, editing, and visual design workflows",
        "family": "gpt-image",
        "releaseDate": "2025-12-16",
        "lastUpdated": "2025-12-16",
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
            "text",
            "image"
          ]
        },
        "limit": {
          "context": 0,
          "input": 0,
          "output": 0
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-3.5-turbo",
    "id": "gpt-3.5-turbo",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-3.5-turbo",
        "digest": "00e272817767d53f57003226e7728179673a0101b92ea070a373956f816de5ba"
      },
      "apiID": "gpt-3.5-turbo",
      "metadata": {
        "name": "GPT-3.5-turbo",
        "description": "Compact GPT model for low-latency assistance and high-volume workloads",
        "family": "gpt",
        "releaseDate": "2023-03-01",
        "lastUpdated": "2023-11-06",
        "openWeights": false,
        "capabilities": {
          "attachment": false,
          "reasoning": false,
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
          "context": 16385,
          "output": 4096
        },
        "cost": {
          "input": 0.5,
          "output": 1.5,
          "cache_read": 0
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-4",
    "id": "gpt-4",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-4",
        "digest": "f6e48d9dc3e1263b8fbd96519c84cd12a9358a56da66429d80a0de11bbc41255"
      },
      "apiID": "gpt-4",
      "metadata": {
        "name": "GPT-4",
        "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
        "family": "gpt",
        "releaseDate": "2023-11-06",
        "lastUpdated": "2024-04-09",
        "openWeights": false,
        "capabilities": {
          "attachment": true,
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
          "context": 8192,
          "output": 8192
        },
        "cost": {
          "input": 30,
          "output": 60
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-4-turbo",
    "id": "gpt-4-turbo",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-4-turbo",
        "digest": "0cc76b6704af9d92c0cfc6e8ce5312a780ebdc592dda88e2117df47da98a797a"
      },
      "apiID": "gpt-4-turbo",
      "metadata": {
        "name": "GPT-4 Turbo",
        "description": "Compact GPT model for low-latency assistance and high-volume workloads",
        "family": "gpt",
        "releaseDate": "2023-11-06",
        "lastUpdated": "2024-04-09",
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
          "context": 128000,
          "output": 4096
        },
        "cost": {
          "input": 10,
          "output": 30
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-4.1-nano",
    "id": "gpt-4.1-nano",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-4.1-nano",
        "digest": "4e2901a57dcb1c0a8d16c4b59fbe91eae99cf6bf87d8e14d648e383326a45c9e"
      },
      "apiID": "gpt-4.1-nano",
      "metadata": {
        "name": "GPT-4.1 nano",
        "description": "Tiny GPT-4.1 option for classification, routing, and very high-volume tasks",
        "family": "gpt-nano",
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
            "image"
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
          "input": 0.1,
          "output": 0.4,
          "cache_read": 0.025
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-4o-2024-05-13",
    "id": "gpt-4o-2024-05-13",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-4o-2024-05-13",
        "digest": "1dfc34533ba32cd1f009244cddf392520ca11e0b040ff1303d1327bd37b24a3e"
      },
      "apiID": "gpt-4o-2024-05-13",
      "metadata": {
        "name": "GPT-4o (2024-05-13)",
        "description": "GPT model for general reasoning, writing, coding, and tool-assisted tasks",
        "family": "gpt",
        "releaseDate": "2024-05-13",
        "lastUpdated": "2024-05-13",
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
          "output": 4096
        },
        "cost": {
          "input": 5,
          "output": 15
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5",
    "id": "gpt-5",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5",
        "digest": "00f79fdf3059b155634d330c5377942b997f866d2894be18bc1fd27cbdf492d3"
      },
      "apiID": "gpt-5",
      "metadata": {
        "name": "GPT-5",
        "description": "Original GPT-5 workhorse for reasoning, coding, writing, and tool workflows",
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
          "input": 1.25,
          "output": 10,
          "cache_read": 0.125
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5-mini",
    "id": "gpt-5-mini",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5-mini",
        "digest": "7b5dc8d3ac5ce77fd307052be841b235365ee5d2da4ad8dc8e80c5454ed580fc"
      },
      "apiID": "gpt-5-mini",
      "metadata": {
        "name": "GPT-5 Mini",
        "description": "Small GPT-5 for responsive agents, coding help, and everyday automation",
        "family": "gpt-mini",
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
          "input": 0.25,
          "output": 2,
          "cache_read": 0.025
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5-nano",
    "id": "gpt-5-nano",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5-nano",
        "digest": "55ad266d71c0bdd84b140501c88c4b21748ce9b8d029b99bb0f60c950e7674a3"
      },
      "apiID": "gpt-5-nano",
      "metadata": {
        "name": "GPT-5 Nano",
        "description": "Tiny GPT-5 lane for routing, extraction, classification, and bulk jobs",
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
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5-pro",
    "id": "gpt-5-pro",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5-pro",
        "digest": "c6ee3d21c7734aa62aed7b1f3a437056ca076605b92b0657f2d84b5bbc04379d"
      },
      "apiID": "gpt-5-pro",
      "metadata": {
        "name": "GPT-5 Pro",
        "description": "Higher-accuracy GPT-5 tier for tough analysis, coding reviews, and planning",
        "family": "gpt-pro",
        "releaseDate": "2025-10-06",
        "lastUpdated": "2025-10-06",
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
          "output": 272000
        },
        "cost": {
          "input": 15,
          "output": 120
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5.2-chat-latest",
    "id": "gpt-5.2-chat-latest",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5.2-chat-latest",
        "digest": "165cd509473f49666778e7af07734188f8338264cd0ba2cdeab1cce2a8c60514"
      },
      "apiID": "gpt-5.2-chat-latest",
      "metadata": {
        "name": "GPT-5.2 Chat",
        "description": "Chat-tuned GPT model for conversational assistance, writing, and tool workflows",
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
          "input": 1.75,
          "output": 14,
          "cache_read": 0.175
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5.3-chat-latest",
    "id": "gpt-5.3-chat-latest",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5.3-chat-latest",
        "digest": "9f329970322624ff386868962718ee34c318278c4f185f4c97a88522821f8768"
      },
      "apiID": "gpt-5.3-chat-latest",
      "metadata": {
        "name": "GPT-5.3 Chat (latest)",
        "description": "Chat-tuned GPT model for conversational assistance, writing, and tool workflows",
        "family": "gpt",
        "releaseDate": "2026-03-03",
        "lastUpdated": "2026-03-03",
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
          "input": 1.75,
          "output": 14,
          "cache_read": 0.175
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-5.3-codex-spark",
    "id": "gpt-5.3-codex-spark",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-5.3-codex-spark",
        "digest": "8cd2e32620c3bbf4820690263ab3582b61126ff948e853340c486854e915932a"
      },
      "apiID": "gpt-5.3-codex-spark",
      "metadata": {
        "name": "GPT-5.3 Codex Spark",
        "description": "Coding-optimized GPT model for repository edits, reviews, and agentic software work",
        "family": "gpt-codex-spark",
        "releaseDate": "2026-02-05",
        "lastUpdated": "2026-02-05",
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
          "context": 128000,
          "input": 100000,
          "output": 32000
        },
        "cost": {
          "input": 1.75,
          "output": 14,
          "cache_read": 0.175
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-image-1",
    "id": "gpt-image-1",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-image-1",
        "digest": "c35d817fbc000813dd14354d19caacccb93d4bb932d8b5f0fa511265dff39b13"
      },
      "apiID": "gpt-image-1",
      "metadata": {
        "name": "gpt-image-1",
        "description": "OpenAI image model for production generation, edits, and brand-safe visual workflows",
        "family": "gpt-image",
        "releaseDate": "2025-04-24",
        "lastUpdated": "2025-04-24",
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
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-image-1-mini",
    "id": "gpt-image-1-mini",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-image-1-mini",
        "digest": "d0f14a809fc91043015623c496aee8d9349674823f22dffe37f7f346f08feef1"
      },
      "apiID": "gpt-image-1-mini",
      "metadata": {
        "name": "gpt-image-1-mini",
        "description": "Image model for prompt-driven generation, editing, and visual design workflows",
        "family": "gpt-image",
        "releaseDate": "2025-09-26",
        "lastUpdated": "2025-09-26",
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
            "text",
            "image"
          ]
        },
        "limit": {
          "context": 0,
          "input": 0,
          "output": 0
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-image-1.5",
    "id": "gpt-image-1.5",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-image-1.5",
        "digest": "b0196ae7d7e31aa6af447d4e531df3e70fb3bd141219c5c9ef6de065e8b626e5"
      },
      "apiID": "gpt-image-1.5",
      "metadata": {
        "name": "gpt-image-1.5",
        "description": "Image model for prompt-driven generation, editing, and visual design workflows",
        "family": "gpt-image",
        "releaseDate": "2025-11-25",
        "lastUpdated": "2025-11-25",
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
            "text",
            "image"
          ]
        },
        "limit": {
          "context": 0,
          "input": 0,
          "output": 0
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "gpt-realtime-2.1",
    "id": "gpt-realtime-2.1",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/gpt-realtime-2.1",
        "digest": "d76311c4ffddbd0032ab4d026529a708b4defd503ef18507e18f0ac11385dc52"
      },
      "apiID": "gpt-realtime-2.1",
      "metadata": {
        "name": "GPT-Realtime-2.1",
        "description": "Realtime speech-to-speech model with configurable reasoning, tool use, and robust voice-agent behavior",
        "family": "gpt",
        "releaseDate": "2026-07-06",
        "lastUpdated": "2026-07-06",
        "openWeights": false,
        "capabilities": {
          "attachment": true,
          "reasoning": true,
          "tools": true,
          "structuredOutput": false,
          "temperature": false,
          "input": [
            "text",
            "audio",
            "image"
          ],
          "output": [
            "text",
            "audio"
          ]
        },
        "limit": {
          "context": 128000,
          "input": 96000,
          "output": 32000
        },
        "cost": {
          "input": 4,
          "output": 24,
          "cache_read": 0.4,
          "input_audio": 32,
          "output_audio": 64
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "o1",
    "id": "o1",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/o1",
        "digest": "abe573b7061e9261600a504e419319b840bbad7533cfd63a0e5ae7409ff4750c"
      },
      "apiID": "o1",
      "metadata": {
        "name": "o1",
        "description": "O-series reasoning model for hard analysis, math, coding, and planning",
        "family": "o",
        "releaseDate": "2024-12-05",
        "lastUpdated": "2024-12-05",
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
          "context": 200000,
          "output": 100000
        },
        "cost": {
          "input": 15,
          "output": 60,
          "cache_read": 7.5
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "o1-pro",
    "id": "o1-pro",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/o1-pro",
        "digest": "991dc515a41b02f2cb858f8478afb36a74ff8f25fe0438c1e3cbd3c5f2b5af01"
      },
      "apiID": "o1-pro",
      "metadata": {
        "name": "o1-pro",
        "description": "O-series reasoning model for hard analysis, math, coding, and planning",
        "family": "o-pro",
        "releaseDate": "2025-03-19",
        "lastUpdated": "2025-03-19",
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
          "context": 200000,
          "output": 100000
        },
        "cost": {
          "input": 150,
          "output": 600
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "o3",
    "id": "o3",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/o3",
        "digest": "c277d1b21384a60634aa029ab8bbaceda4a32ac5ee9a5e75e0e1d43022c961a4"
      },
      "apiID": "o3",
      "metadata": {
        "name": "o3",
        "description": "Deliberate o-series reasoner for hard math, coding, and multi-step analysis",
        "family": "o",
        "releaseDate": "2025-04-16",
        "lastUpdated": "2025-04-16",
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
          "context": 200000,
          "output": 100000
        },
        "cost": {
          "input": 2,
          "output": 8,
          "cache_read": 0.5
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "o3-mini",
    "id": "o3-mini",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/o3-mini",
        "digest": "ad674ab55df6958b996e3d3f1cf98ebe1d8379606a0996577a6f9c904c2ff204"
      },
      "apiID": "o3-mini",
      "metadata": {
        "name": "o3-mini",
        "description": "Smaller o-series reasoner for economical coding, math, and planning tasks",
        "family": "o-mini",
        "releaseDate": "2024-12-20",
        "lastUpdated": "2025-01-29",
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
          "context": 200000,
          "output": 100000
        },
        "cost": {
          "input": 1.1,
          "output": 4.4,
          "cache_read": 0.55
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "o3-pro",
    "id": "o3-pro",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/o3-pro",
        "digest": "5b1075c7cf64f4e11c9a28aafe19cfeb2e24594a7b3f1eb8f2354e90a75cb6ee"
      },
      "apiID": "o3-pro",
      "metadata": {
        "name": "o3-pro",
        "description": "High-effort o3 tier for difficult technical reasoning and careful answers",
        "family": "o-pro",
        "releaseDate": "2025-06-10",
        "lastUpdated": "2025-06-10",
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
          "context": 200000,
          "output": 100000
        },
        "cost": {
          "input": 20,
          "output": 80
        }
      }
    }
  },
  {
    "provider": "openai",
    "sourceID": "o4-mini",
    "id": "o4-mini",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/openai/models/o4-mini",
        "digest": "67d6b701bdba34fa8fcafe6e89913c7a9887e85129aba27ab8ba9eadbd5dc47d"
      },
      "apiID": "o4-mini",
      "metadata": {
        "name": "o4-mini",
        "description": "Fast o-series model for compact reasoning, coding, and tool use",
        "family": "o-mini",
        "releaseDate": "2025-04-16",
        "lastUpdated": "2025-04-16",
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
          "context": 200000,
          "output": 100000
        },
        "cost": {
          "input": 1.1,
          "output": 4.4,
          "cache_read": 0.275
        }
      }
    }
  },
  {
    "provider": "anthropic",
    "sourceID": "claude-sonnet-4-5",
    "id": "claude-sonnet-4-5",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/anthropic/models/claude-sonnet-4-5",
        "digest": "ca87a42fab3b19d6692f99fb2e6219e4b87a29665d26e0885aeba17d166ab547"
      },
      "apiID": "claude-sonnet-4-5",
      "metadata": {
        "name": "Claude Sonnet 4.5 (latest)",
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
          "context": 1000000,
          "output": 64000
        },
        "cost": {
          "input": 3,
          "output": 15,
          "cache_read": 0.3,
          "cache_write": 3.75
        }
      }
    }
  },
  {
    "provider": "anthropic",
    "sourceID": "claude-sonnet-4-5-20250929",
    "id": "claude-sonnet-4-5-20250929",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/anthropic/models/claude-sonnet-4-5-20250929",
        "digest": "d2606431dd1fda34a8f591322dc509ffac6add6d8d732bcf18a57e60131a66be"
      },
      "apiID": "claude-sonnet-4-5-20250929",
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
          "context": 1000000,
          "output": 64000
        },
        "cost": {
          "input": 3,
          "output": 15,
          "cache_read": 0.3,
          "cache_write": 3.75
        }
      }
    }
  },
  {
    "provider": "amazon-bedrock",
    "sourceID": "eu.anthropic.claude-fable-5",
    "id": "eu.anthropic.claude-fable-5",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/amazon-bedrock/models/eu.anthropic.claude-fable-5",
        "digest": "7d9d52b3c056db7929e95da9fd573ff1b5f9d7bd0ce81abaf19002d53b5d3b69"
      },
      "apiID": "eu.anthropic.claude-fable-5",
      "metadata": {
        "name": "Claude Fable 5 (EU)",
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
          "input": 11,
          "output": 55,
          "cache_read": 1.1,
          "cache_write": 13.75
        }
      }
    }
  },
  {
    "provider": "amazon-bedrock",
    "sourceID": "jp.anthropic.claude-opus-5",
    "id": "jp.anthropic.claude-opus-5",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/amazon-bedrock/models/jp.anthropic.claude-opus-5",
        "digest": "12abf2c618b7c3e25295e342a46625408808890fd4ff917b41837399a6b44aec"
      },
      "apiID": "jp.anthropic.claude-opus-5",
      "metadata": {
        "name": "Claude Opus 5 (JP)",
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
      }
    }
  },
  {
    "provider": "amazon-bedrock",
    "sourceID": "jp.anthropic.claude-sonnet-5",
    "id": "jp.anthropic.claude-sonnet-5",
    "disposition": "approved-removal",
    "previous": {
      "provenance": {
        "kind": "models-dev",
        "bodyDigest": "d3664a808eabb66cb7bb50487193c963cb234ec1d7a53ee5a0143ec1cd93e56a",
        "path": "providers/amazon-bedrock/models/jp.anthropic.claude-sonnet-5",
        "digest": "56f0dadd4a4933b260448852e672a7ef5c909667ffd636b7bfcd2d167e40726b"
      },
      "apiID": "jp.anthropic.claude-sonnet-5",
      "metadata": {
        "name": "Claude Sonnet 5 (JP)",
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
      }
    }
  }
] as const
