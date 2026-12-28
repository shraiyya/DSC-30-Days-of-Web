# Historical chat example

The example no longer connects to the original shared Firebase project. Define `window.CHAT_FIREBASE_CONFIG` with your own authorized project before loading `firebase.js`.

Firebase web configuration identifies a project; it does not replace authentication or database access rules. Review both before enabling writes. The audit did not contact the historical database.

Chat messages now use text insertion instead of interpolating user content into HTML. This prevents message text from becoming markup in the chat view.
