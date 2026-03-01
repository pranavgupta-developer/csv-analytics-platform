import anthropic
import os

client = anthropic.Anthropic(
    api_key=os.getenv("CLAUDE_API_KEY")
)

def generate_sql(prompt):
    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=1024,
        messages=[
            {"role": "user", "content": prompt}
        ]
    )
    return response.content[0].text