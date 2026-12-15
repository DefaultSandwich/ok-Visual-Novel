
const scriptCache

async function getScript() {
    const url = "./storyAssets/GameScript.md";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        scriptCache = await response.text();
        console.log(scriptCache);
    } catch (error) {
        console.error(error.message);
    }
}

let script = []

function setUpScript() {
    script = scriptCache.split(/\r?\n/)
    console.log(script)


}

function loadDialogue() {
    document.getElementById().innerHTML = script[0]

}




let UIvisible = true

function toggleUI() {
    UIvisible = !UIvisible

    document.getElementById("ui").hidden = !UIvisible
}