const fs = require("fs");
const path = require("path");

function getGoogleServicesVersion(context) {
    const plugin =
        context.opts.plugin &&
        context.opts.plugin.pluginInfo;

    if (!plugin) {
        return "4.4.4";
    }

    const preferences =
        plugin.getPreferences();

    return (
        preferences.GOOGLE_SERVICES_VERSION ||
        "4.4.4"
    );
}

function addProjectLevelDependency(
    platformRoot,
    googleServicesVersion
) {

    const dependency =
        `classpath "com.google.gms:google-services:${googleServicesVersion}"`;

    const projectBuildFile =
        path.join(platformRoot, "build.gradle");

    if (!fs.existsSync(projectBuildFile)) {
        console.error(
            "Unable to find project build.gradle"
        );
        return;
    }

    let fileContents =
        fs.readFileSync(
            projectBuildFile,
            "utf8"
        );

    if (
        fileContents.includes(
            "com.google.gms:google-services"
        )
    ) {
        console.log(
            "Google Services dependency already exists"
        );
        return;
    }

    const regex =
        /dependencies\s*\{/;

    const match =
        regex.exec(fileContents);

    if (!match) {

        console.error(
            "Unable to locate buildscript dependencies block"
        );

        return;
    }

    const insertLocation =
        match.index +
        match[0].length;

    fileContents =
        fileContents.substring(
            0,
            insertLocation
        ) +
        "\n        " +
        dependency +
        "\n" +
        fileContents.substring(
            insertLocation
        );

    fs.writeFileSync(
        projectBuildFile,
        fileContents,
        "utf8"
    );

    console.log(
        "Added Google Services dependency:",
        dependency
    );
}

module.exports = context => {
    "use strict";

    return new Promise(resolve => {
        addProjectLevelDependency(
            path.join(context.opts.projectRoot, "platforms/android"),
            getGoogleServicesVersion(context)
        );
        resolve();
    });
};
