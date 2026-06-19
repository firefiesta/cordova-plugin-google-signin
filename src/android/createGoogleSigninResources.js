const fs = require("fs");
const path = require("path");

function getClientId(context) {
    const plugin =
        context.opts.plugin &&
        context.opts.plugin.pluginInfo;

    if (!plugin) {
        return null;
    }

    const preferences =
        plugin.getPreferences();

    return preferences.CLIENT_ID || null;
}

module.exports = function(context) {

    const clientId = getClientId(context);

    if (!clientId) {

        console.error(
            "[GoogleSignInPlugin] CLIENT_ID not defined"
        );

        return;
    }

    const targetDirectory =
        path.join(
            context.opts.projectRoot,
            "platforms",
            "android",
            "app",
            "src",
            "main",
            "res",
            "values"
        );

    if (!fs.existsSync(targetDirectory)) {
        console.error(
            "[GoogleSignInPlugin] Android values directory not found"
        );
        return;
    }

    const targetFile =
        path.join(
            targetDirectory,
            "google_signin.xml"
        );

    const xml = `<?xml version="1.0" encoding="utf-8"?> <resources>     <string name="default_client_id">${clientId}</string> </resources>`;

    fs.writeFileSync(
        targetFile,
        xml,
        "utf8"
    );

    console.log(
        "[GoogleSignInPlugin] Generated:",
        targetFile
    );

    console.log(
        "[GoogleSignInPlugin] CLIENT_ID:",
        clientId
    );
};
