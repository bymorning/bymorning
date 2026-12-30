# Google Workspace MCP plugin

`@bymorning/plugin-google-mcp` registers the Google-hosted Google Workspace MCP servers selected in its configuration
via `context.mcp.transform`. The shipped apps package it without enabling it. The host owns the MCP transport, the
per-member OAuth Connection, and Permission assertions. No secret material lives in plugin options, metadata, logs, or
errors.

```jsonc
{ "plugins": [{ "package": "@bymorning/plugin-google-mcp" }] }
```

Use `"options"` to select servers and narrow their scopes, for example
`{ "enable-chat": false, "enable-universal": true, "scopes-gmail": ["gmail.readonly"] }`. Each server has three
options:

| Option            | Default                          | Meaning                                                                                         |
| ----------------- | -------------------------------- | ----------------------------------------------------------------------------------------------- |
| `enable-<server>` | `true`, Universal Search `false` | Register the server. Universal Search is in Developer Preview and overlaps the product servers. |
| `url-<server>`    | Google's endpoint                | HTTPS endpoint without credentials, query, or fragment.                                         |
| `scopes-<server>` | Every scope in the table below   | The scopes a Connection asks for: one or more of the server's own scopes, never another scope.  |

Use `"-google.workspace-mcp"` in the plugin list to disable it. Moving the package does not change plugin or MCP
server IDs (`google.workspace-mcp.<server>`).

## Google Cloud setup

Google's authorization server registers no clients and accepts only confidential ones, so each Workspace brings its own
Google Cloud OAuth client. In the Google Cloud project:

1. Enable the product APIs and the MCP services of the servers you register. Tasks needs no product API, and People
   serves MCP from `people.googleapis.com`. Universal Search needs the project in the Google Workspace Developer
   Preview Program.

   ```
   gcloud services enable gmail.googleapis.com gmailmcp.googleapis.com \
     drive.googleapis.com drivemcp.googleapis.com docs.googleapis.com docsmcp.googleapis.com \
     sheets.googleapis.com sheetsmcp.googleapis.com slides.googleapis.com slidesmcp.googleapis.com \
     calendar-json.googleapis.com calendarmcp.googleapis.com chat.googleapis.com chatmcp.googleapis.com \
     tasksmcp.googleapis.com people.googleapis.com --project=PROJECT_ID
   ```

2. Add the scopes below to the OAuth consent screen.
3. Create an OAuth client of type **Web application** with the redirect URI `${APP_ORIGIN}/auth/integration/callback`,
   and select **Use this client for an AI-powered agent**. Without that setting, Google refuses every request with a
   generic invalid token error. Use a new client if an existing one cannot take the setting or also serves other
   features.
4. For Chat write Tools such as `send_message`, configure a Chat app under Google Chat API > Configuration with
   interactive features off. Read-only Chat Tools do not need it.

Then a Workspace administrator saves the client ID and secret on each registered server's Integration, named
`google.workspace-mcp.<server> MCP`. Each server is its own Integration, so the same client is saved once per server.
ByMorning asks Google for offline access (`access_type=offline`, `prompt=consent`) so a Connection gets a refresh token
and members do not sign in again every hour.

## Member Connection flow

Registering this plugin in a Workspace only makes the servers available; it does not authorize any Google account. Each
member connects their own Google account on each server through the host MCP Connection flow, and Tools resolve that
member's active Connection at execution time. One member's Connection is never a fallback for another member. A
permitted shared Workspace Connection does not apply to these personal-data servers.

Google asks the member to approve sensitive actions through MCP form elicitation on the `/mcp/v1` endpoints, which the
host supports. People has no elicitation.

## Servers

From Google's [Configure the Google Workspace MCP servers](https://developers.google.com/workspace/guides/configure-mcp-servers)
and [Universal Search](https://developers.google.com/workspace/guides/universal-search-mcp) guides. Scopes are relative
to `https://www.googleapis.com/auth/`.

| Server           | MCP endpoint                                 | Status            | OAuth scopes                                                                                                                                                                                                                          |
| ---------------- | -------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gmail            | `https://gmailmcp.googleapis.com/mcp/v1`     | GA                | `gmail.readonly`, `gmail.compose`, `gmail.modify`, `gmail.settings.basic` (only for `create_filter`)                                                                                                                                  |
| Drive            | `https://drivemcp.googleapis.com/mcp/v1`     | GA                | `drive.readonly`, `drive.file`                                                                                                                                                                                                        |
| Docs             | `https://docsmcp.googleapis.com/mcp/v1`      | GA                | `drive.readonly`, `drive.file`, `documents.readonly`, `documents`                                                                                                                                                                     |
| Sheets           | `https://sheetsmcp.googleapis.com/mcp/v1`    | GA                | `drive.readonly`, `drive.file`, `spreadsheets.readonly`, `spreadsheets`                                                                                                                                                               |
| Slides           | `https://slidesmcp.googleapis.com/mcp/v1`    | GA                | `drive.readonly`, `drive.file`, `presentations.readonly`, `presentations`                                                                                                                                                             |
| Calendar         | `https://calendarmcp.googleapis.com/mcp/v1`  | GA                | `calendar.calendarlist.readonly`, `calendar.events.freebusy`, `calendar.events.readonly`, `calendar.events`                                                                                                                           |
| Chat             | `https://chatmcp.googleapis.com/mcp/v1`      | GA                | `chat.spaces.readonly`, `chat.memberships.readonly`, `chat.messages.readonly`, `chat.messages.create`, `chat.users.readstate`, `chat.users.spacesettings`, `chat.memberships`, `chat.messages.reactions.create`, `chat.spaces.create` |
| Tasks            | `https://tasksmcp.googleapis.com/mcp/v1`     | GA                | `tasks.readonly`, `tasks`                                                                                                                                                                                                             |
| People           | `https://people.googleapis.com/mcp/v1`       | GA                | `directory.readonly`, `userinfo.profile`, `contacts.readonly`                                                                                                                                                                         |
| Universal Search | `https://workspacemcp.googleapis.com/mcp/v1` | Developer Preview | `gmail.readonly`, `drive.readonly`, `calendar.readonly`, `chat.messages.readonly`, `chat.spaces.readonly`, `chat.memberships.readonly`                                                                                                |

Universal Search searches only the products whose scopes were granted. Without the Chat spaces and memberships scopes
it cannot tell who is in a conversation, so Chat results may need confirmation or be filtered out. Google's Classroom
server is not included: it is in Developer Preview and applies only to Education editions.

ByMorning lists each server's Tools from the server itself, so the Tools follow Google's releases.

## Security

- MCP servers act with the authorizing member's permissions, so untrusted emails, documents, or chat messages that these
  Tools read are a prompt-injection surface. Screen untrusted inputs and review agent actions; Google recommends Model
  Armor or an equivalent documented control.
- Narrow `scopes-<server>` to what the Workspace needs. A read-only Gmail, for example, is
  `"scopes-gmail": ["gmail.readonly"]`.

## When to use MCP vs native

- Use this MCP plugin when an agent needs standardized, user-delegated access to Workspace data with per-member OAuth,
  narrow per-product scopes, and no Google API client code to own.
- Use native REST (for example the `google.gmail.openapi` Tools in `@bymorning/plugin-google`) when the task needs
  operations outside the MCP Tools, service-account or domain-wide delegation, background execution without a
  per-member OAuth Connection, or tighter request-level control over quotas and retries.
- Use Universal Search when the agent must find context across products first, then use the product server (or native
  REST) for the follow-up action.

The MCP overview lists package plugins alongside MCP servers. Direct Tools and Code Mode Tools follow the normal
`codemode` presentation and Workspace Permission rules.
