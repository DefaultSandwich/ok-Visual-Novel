
let scriptCache
let line = 1

async function fetchScript() {
    const url = "./storyAssets/GameScript.md";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        scriptCache =  await response.text();
        console.log(scriptCache);

        await parseScript();
        await loadDialogue();

    } catch (error) {
        console.error(error.message);
    }
}

let script = []

function parseScript() {

    script = scriptCache.split(/\r?\n/)
    console.log(script)


}

function loadDialogue() {
    document.getElementById("dialogue").innerHTML = script[line - 1]

}

function nextLine(){
    //Increase line by one
    line++
    //update dialogue html
    loadDialogue()
}



let UIvisible = true

function toggleUI() {
    UIvisible = !UIvisible

    document.getElementById("ui").hidden = !UIvisible
}