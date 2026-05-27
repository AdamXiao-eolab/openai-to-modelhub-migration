# OpenAI → ModelHub Migration Examples

Complete, tested code examples for migrating from OpenAI to ModelHub (DeepSeek V4 Flash) in multiple languages.

**The switch takes one line: change the base URL.**

## 🚀 Quick Start

### Python
```python
# BEFORE: OpenAI
from openai import OpenAI
client = OpenAI(api_key="sk-...")

# AFTER: ModelHub
client = OpenAI(
    api_key="mh-sk-...",
    base_url="https://modelhub-api.com/v1"
)

# Everything below stays the same
response = client.chat.completions.create(
    model="deepseek-v4-flash",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
```

### Node.js / TypeScript
```javascript
// BEFORE: OpenAI
import OpenAI from 'openai';
const client = new OpenAI({ apiKey: 'sk-...' });

// AFTER: ModelHub
const client = new OpenAI({ 
    apiKey: 'mh-sk-...', 
    baseURL: 'https://modelhub-api.com/v1' 
});

// Everything below stays the same
const response = await client.chat.completions.create({
    model: 'deepseek-v4-flash',
    messages: [{ role: 'user', content: 'Hello!' }]
});
```

### cURL
```bash
# BEFORE: OpenAI
curl https://api.openai.com/v1/chat/completions \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "gpt-4o", "messages": [{"role":"user","content":"Hello!"}]}'

# AFTER: ModelHub
curl https://modelhub-api.com/v1/chat/completions \
  -H "Authorization: Bearer mh-sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "deepseek-v4-flash", "messages": [{"role":"user","content":"Hello!"}]}'
```

### Go
```go
package main

import (
    "context"
    openai "github.com/sashabaranov/go-openai"
)

func main() {
    // BEFORE: client := openai.NewClient("sk-...")
    
    // AFTER: ModelHub
    config := openai.DefaultConfig("mh-sk-...")
    config.BaseURL = "https://modelhub-api.com/v1"
    client := openai.NewClientWithConfig(config)
    
    // Everything below stays the same
    resp, _ := client.CreateChatCompletion(
        context.Background(),
        openai.ChatCompletionRequest{
            Model: "deepseek-v4-flash",
            Messages: []openai.ChatCompletionMessage{
                {Role: "user", Content: "Hello!"},
            },
        },
    )
    println(resp.Choices[0].Message.Content)
}
```

### Rust
```rust
// BEFORE:
// let client = reqwest::Client::new();
// client.post("https://api.openai.com/v1/chat/completions")
//     .header("Authorization", "Bearer sk-...");

// AFTER: ModelHub
let client = reqwest::Client::new();
let resp = client.post("https://modelhub-api.com/v1/chat/completions")
    .header("Authorization", "Bearer mh-sk-...")
    .json(&serde_json::json!({
        "model": "deepseek-v4-flash",
        "messages": [{"role": "user", "content": "Hello!"}]
    }))
    .send()
    .await?;
```

## 📂 Full Examples

See `examples/` for runnable code in each language.

| Language | File | Run |
|----------|------|-----|
| Python | `examples/python/migrate.py` | `python examples/python/migrate.py` |
| Node.js | `examples/node/migrate.mjs` | `node examples/node/migrate.mjs` |
| Go | `examples/go/migrate.go` | `go run examples/go/migrate.go` |
| Rust | `examples/rust/migrate.rs` | `cargo run` |

## 💰 Cost Comparison

Running 100M tokens/month through this migration:

| Provider | Cost/month | Savings |
|----------|-----------|---------|
| GPT-5.5 | $900.00 | — |
| **DeepSeek V4 Flash (ModelHub)** | **$21.00** | **43x cheaper** |
| GPT-4o mini | $33.00 | 27x cheaper |
| Claude Haiku 3.5 | $208.00 | 4x cheaper |

## 🔗 Get Your Free API Key

1. Go to [modelhub-api.com](https://modelhub-api.com)
2. Enter your email
3. Get $5 free credit — no credit card needed
4. Copy your `mh-sk-...` key
5. Replace the base URL and API key in the examples above

That's it. Your existing code works. Your cost drops 43x.

---

*Licensed under MIT. Built with ❤️.*
