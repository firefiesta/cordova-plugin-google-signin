const fs = require("fs");
const path = require("path");

/**
 * FIX: context.opts.plugin.pluginInfo.getPreferences() only returns the
 * *default* values declared in this plugin's own plugin.xml
 * (<preference name="CLIENT_ID" /> has no default attribute, so this
 * always resolved to undefined/null) -- it does NOT return the actual
 * value configured for this project via package.json's
 * cordova.plugins["cordova-plugin-google-signin"].CLIENT_ID or via
 * config.xml's <plugin><variable> entries. That's why this always failed
 * silently regardless of what was correctly set in package.json.
 *
 * We read the real, project-level configured value directly instead,
 * preferring package.json (cordova.plugins) and falling back to
 * config.xml (<plugin name="..."><variable name="CLIENT_ID" .../>) for
 * projects that manage plugin variables that way instead.
 */
function getClientId(context) {
    const projectRoot = context.opts.projectRoot;

    // 1. Try package.json -> cordova.plugins["cordova-plugin-google-signin"].CLIENT_ID
    try {
        const packageJsonPath = path.join(projectRoot, "package.json");
        if (fs.existsSync(packageJsonPath)) {
            const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
            const pluginPrefs =
                packageJson.cordova &&
                packageJson.cordova.plugins &&
                packageJson.cordova.plugins["cordova-plugin-google-signin"];
            if (pluginPrefs && pluginPrefs.CLIENT_ID) {
                return pluginPrefs.CLIENT_ID;
            }
        }
    } catch (err) {
        console.error("[GoogleSignInPlugin] Error reading package.json:", err.message);
    }

    // 2. Fallback: config.xml -> <plugin name="cordova-plugin-google-signin"><variable name="CLIENT_ID" value="..."/>
    try {
        const configXmlPath = path.join(projectRoot, "config.xml");
        if (fs.existsSync(configXmlPath)) {
            const configXml = fs.readFileSync(configXmlPath, "utf8");
            const pluginBlockMatch = configXml.match(
                /<plugin\s+name=["']cordova-plugin-google-signin["'][^>]*>([\s\S]*?)<\/plugin>/
            );
            if (pluginBlockMatch) {
                const variableMatch = pluginBlockMatch[1].match(
                    /<variable\s+name=["']CLIENT_ID["']\s+value=["']([^"']+)["']/
                );
                if (variableMatch) {
                    return variableMatch[1];
                }
            }
        }
    } catch (err) {
        console.error("[GoogleSignInPlugin] Error reading config.xml:", err.message);
    }

    return null;
}

module.exports = function(context) {
    const clientId = getClientId(context);

    if (!clientId) {
        console.error(
            "[GoogleSignInPlugin] CLIENT_ID not defined. " +
            "Set it via package.json (cordova.plugins['cordova-plugin-google-signin'].CLIENT_ID) " +
            "or config.xml (<plugin name=\"cordova-plugin-google-signin\"><variable name=\"CLIENT_ID\" value=\"...\"/></plugin>)."
        );
        return;
    }

    const targetDirectory = path.join(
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
        console.error("[GoogleSignInPlugin] Android values directory not found");
        return;
    }

    const targetFile = path.join(targetDirectory, "google_signin.xml");

    const xml = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="default_client_id">${clientId}</string>
</resources>`;

    fs.writeFileSync(targetFile, xml, "utf8");

    console.log("[GoogleSignInPlugin] Generated:", targetFile);
    console.log("[GoogleSignInPlugin] CLIENT_ID:", clientId);
};