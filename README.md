# Pocket AI — Xiaomi Vela Quick App

A compact Vela JS starter project for a 212×520 vertical watch display.

## Compatibility note (important)

The official Xiaomi Vela documentation currently lists `system.fetch` as **not supported on Xiaomi Band 10**. Therefore this project does **not** attempt a direct Gemini HTTP request from the band. The watch sends prompts to a paired phone using `system.interconnect`; the companion app/server performs the HTTPS request. This is the intended route for Band 10, subject to the companion app being installed, correctly signed, and integrated.

This is a source project, not a prebuilt `.rpk`. Build/sign/install it with the Xiaomi AIoT-IDE and verify it on the target firmware. Band 11 compatibility and display scaling should be checked against its final public SDK/firmware documentation.

## Structure

```text
pocket-ai-vela/
├── README.md
├── package.json
├── companion/
│   └── README.md
└── src/
    ├── manifest.json
    ├── app.ux
    ├── common/
    │   └── formulas.js
    └── pages/
        └── index/
            └── index.ux
```

## Build an RPK

1. Install Xiaomi's **AIoT-IDE** and its Vela project tooling.
2. Open this project folder (the folder containing `package.json`); the source directory must remain named `src`.
3. Select the watch/band simulator target if available. Run the app and check the narrow-screen layout.
4. For a debug package, use **Package** in the IDE. The generated debug RPK is placed in `dist/`.
5. For a release package, configure a signing certificate/private key using the IDE's Publish flow, then use **Publish**. Keep the signing key safe and use the same certificate for future updates.
6. Install/test the resulting RPK through the supported Mi Fitness third-party-app debugging workflow available for your device and region.

The exact distribution/installation path may be restricted by Xiaomi's developer access and device firmware.

## Gemini setup

See `companion/README.md`. Do not put a Gemini API key in the watch source or ship it in an APK. The companion side should keep the key server-side (or in a secure backend) and return only a concise answer.
