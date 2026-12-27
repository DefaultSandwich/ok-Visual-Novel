
let scriptCache
let label = "start"
let line
let lineID = 0
let script
let withinMenu = false
let backLog = []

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
        script = scriptCache
        lineID = -1
        await nextLine();

    } catch (error) {
        console.error(error.message);
    }
}



// function parseScript() {
// //temporarily disabled for now, json file directly used in the meantime
//     script = scriptCache
//         .trim()
//         .split("\n")
//         .map(line => {
//             line = line.trim();

//             if (line.startsWith('"') && line.endsWith('"')) {
//                 return {
//                     type: "say",
//                     content: line.slice(1, -1)
//                 };
//             }

//             return
//             parseCommand(line);



//         });
//     console.log(script)


// }

// function parseCommand(line) {
//     let command = line



//     return {
//         type: "command",
//         command: line[0],
//         content: line[1]
//     };
// }



function loadDialogue() {
    //update name tag
    document.getElementById("nameTag").innerHTML = line["name"];
    //update dialogue
    document.getElementById("dialogue").innerHTML = line["text"];

    //log in backlog
    updateBacklog()





}


let nestedLineID
let optionID

function nextLine() {
    //function called from game.html, button id = "next"
    console.log("next line")



    //advances to the next line based on whether nested within menu or not
    if (!withinMenu) {
        lineID++
        line = script[label][lineID]
    } else {

        nestedLineID++
        line = script[label][lineID]["options"][optionID]["commands"][nestedLineID]
    }

    loadCommand()



}

function loadCommand(depth) {
    console.log(lineID)
    console.log(nestedLineID)
    console.log(depth)
    console.log(line)


    if (line == undefined) {
        console.warn("line undefined")
        return
    }

    //check if command exceeds limit
    if (lineID > script[label].length) {
        console.warn("lineID exceeds script length")
        return
    }

    //the depth check has been temporarily disabled!
    //check excessive recursion
    if (depth > 5) {
        console.warn("excessive recursion detected")
        return
    }



    //switch based on command
    switch (line["command"]) {
        case "say":
            loadDialogue()
            break
            ;

        case "menu":
            if (withinMenu) {
                console.warn("menu command may not be executed within a menu")
            }

            showMenu();
            break
            ;
        case "show":
            showObject()
            nextLine()

            break
            ;
        case "hide":
            hideObject()
            nextLine()

            break
            ;
        case "jump":
            withinMenu = false
            label = line["label"]
            console.log(label)
            lineID = -1
            nextLine()
            break

            ;
        case "return":
            document.location = "./index.html"
            break
            ;
    }
}

function showObject() {
    document.getElementById(script[label][lineID]["object"]).hidden = false

    let img = "./storyAssets/sprites/"
    img += line["object"]
    img += " "
    img += line["variant"]
    img += ".png"

    document.getElementById(line["object"]).src = img

}

function hideObject() {
    document.getElementById(line["object"]).hidden = true
}


function showMenu() {
    withinMenu = true

    //unhide menu
    document.getElementById("menu").hidden = false

    //disable next button
    document.getElementById("next").disabled = true

    //setup options
    for (let i = 1; i < 5; i++) {
        //note options are labeled option 1 to 4, but arrays start from 0


        if (i - 1 < line["options"].length) {
            //show and label options
            document.getElementById(`option${i}`).hidden = false
            document.getElementById(`option${i}`).innerHTML = line["options"][i - 1]["text"]

        } else {
            //hide unneeded options
            document.getElementById(`option${i}`).hidden = true
        }




    }

}

function chooseOption(option) {
    //this function is called from the game.html file, directly from the buttons

    //Option id should be 1 less than, since js starts from 0 not 1
    optionID = option - 1

    // line["options"][option - 1]["commands"]
    withinMenu = true

    //hide menu
    document.getElementById("menu").hidden = true
    //un-disable next button
    document.getElementById("next").disabled = false

    //set to negative one as nextLine() increases it by one before moving on
    nestedLineID = -1
    nextLine()
}



let UIvisible = true

function toggleUI() {
    UIvisible = !UIvisible

    document.getElementById("ui").hidden = !UIvisible
}

function runCommand(command) {
    console.log(command)
}


function showLog() {
    document.getElementById("log").hidden = false
}

function hideLog() {
    document.getElementById("log").hidden = true
}

function updateBacklog() {
    //add line to backLog array
    backLog.push(line)

    //fetch logContent element
    const logContent = document.getElementById("logContent")

    //create new line in logContent
    const newLine = document.createElement("div")
    newLine.className = "line"
    //create NameTag
    const nameTag = document.createElement("div")
    nameTag.className = "smallNameTag"

    let name = backLog[backLog.length - 1]["name"]

    if (backLog.length > 1) {
        nameTag.innerHTML = name
        if (name != backLog[backLog.length - 2]["name"] || ) {
            nameTag.innerHTML = ""
        }
    }



    //create text
    const textLine = document.createElement("div")
    textLine.className = "textLine"
    textLine.innerHTML = backLog[backLog.length - 1]["text"]

    newLine.append(nameTag)
    newLine.append(textLine)


    logContent.append(newLine)
}