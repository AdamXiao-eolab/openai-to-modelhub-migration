"""
ModelHub Migration Example — Python
Switch from OpenAI to DeepSeek V4 Flash via ModelHub
"""
from openai import OpenAI

# Just change these two lines:
client = OpenAI(
    api_key="YOUR_MODELHUB_API_KEY",  # Get at https://modelhub-api.com
    base_url="https://modelhub-api.com/v1"
)

# Everything below stays exactly the same as OpenAI
response = client.chat.completions.create(
    model="deepseek-v4-flash",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Write a short poem about AI."}
    ],
    temperature=0.7,
    max_tokens=500
)

print("Response:")
print(response.choices[0].message.content)
print(f"\nTokens used: {response.usage.total_tokens}")
print(f"Cost: ${response.usage.total_tokens * 0.00000021:.6f}")  # DeepSeek blended rate
