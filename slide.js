
let scriptCache
let lineID = 1

async function fetchScript() {
    //temporarily using scriptJson until parser is ready
    const url = "./storyAssets/scriptJSON.json";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        // remember to switch back to .text()
        scriptCache = await response.json();
        console.log(scriptCache);

        //await parseScript();
        await loadDialogue();

    } catch (error) {
        console.error(error.message);
    }
}

let script = []

function parseScript() {
//temporarily disabled for now, json file directly used in the meantime
    script = scriptCache
        .trim()
        .split("\n")
        .map(line => {
            line = line.trim();

            if (line.startsWith('"') && line.endsWith('"')) {
                return {
                    type: "say",
                    content: line.slice(1, -1)
                };
            }

            return
            parseCommand(line);



        });
    console.log(script)


}

function parseCommand(line) {
    let command = line



    return {
        type: "command",
        command: line[0],
        content: line[1]
    };
}



function loadDialogue() {
    switch (script[lineID - 1].type) {
        case "dialogue":
            document.getElementById("dialogue").innerHTML = script[lineID - 1].content;

        case "command":
            runCommand((script[line - 1].content));


    }

}

function nextLine() {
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

function runCommand(command) {
    console.log(command)
}