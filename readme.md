
# Intro
With this extension you can create custom rules that apply to chroma tab's configuration and change the fevicon to wichever emoji you'd like (that is inside the pre-selected list)

# Example of configs
### Azure devops
```
   {
     "url": "https://dev.azure.com/*/_workitems/*",
     "emoji": "✅"
   },
   {
     "url": "https://dev.azure.com/*/_sprints/*",
     "emoji": "✅"
   },
   {
     "url": "https://dev.azure.com/*/_git/*",
     "emoji": "🌱"
   },
   {
     "url": "https://dev.azure.com/*/_wiki/*",
     "emoji": "📘"
   }
   ```

# Export rules
You can export the rules with the buttons "download" or "copy" and then upload the exported json in other devices. The rules are stored at extension storage level and doesn't have persistence.