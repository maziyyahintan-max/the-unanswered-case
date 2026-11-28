
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyMXxayFKDTkWzRkfTzSWVVrMODuY3tsq-aaRZ4aqcVWJSkYE4Fg5cQfr6q6VmJDRZS/exec";

const caseData = {
    chapter: 1,
    title: "THE FORGOTTEN FILE",

    documents: [
        {
            name: "DOCUMENT 001",
            title: "Initial Incident Report",
            content: `
CASE NUMBER: 026-U
CLASSIFICATION: CONFIDENTIAL

Three weeks ago, an individual became
unreachable without providing an explanation.

According to archived records, the last
ordinary conversation took place on
14 October.

No argument was reported.

No warning was recorded.

The reason behind the disappearance
remains unknown.

[ END OF REPORT ]
            `
        },

        {
            name: "DOCUMENT 002",
            title: "Archive Inventory",
            content: `
RECOVERED ITEMS:

ITEM A — Conversation transcript
DATE: 14 OCTOBER

ITEM B — Handwritten note
DATE: 16 OCTOBER

ITEM C — Telephone record
DATE: 18 OCTOBER

The items were found in the wrong order.

The investigator must reconstruct
the original timeline.

[ END OF DOCUMENT ]
            `
        },

        {
            name: "DOCUMENT 003",
            title: "Anonymous Note",
            content: `
A note was discovered beneath
the archive box.

It reads:

"Do not trust the order in which
the evidence was discovered.

The dates will tell you what
happened first.

Begin with the earliest record."

[ END OF NOTE ]
            `
        }
    ]
};


function startGame() {
    showChapterOne();
}


function showChapterOne() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 01
        </p>

        <h1>THE FORGOTTEN FILE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Three documents. Three dates.
            One unexplained disappearance.
        </p>

        <br><br>

        <p>
            An archive box was delivered
            to the investigation department.
        </p>

        <br>

        <p>
            Inside were three documents
            belonging to the same case.
        </p>

        <br>

        <p class="status">
            SELECT A DOCUMENT TO INVESTIGATE
        </p>

        <div class="document-list">

            <button onclick="openDocument(0)">
                DOCUMENT 001
            </button>

            <br><br>

            <button onclick="openDocument(1)">
                DOCUMENT 002
            </button>

            <br><br>

            <button onclick="openDocument(2)">
                DOCUMENT 003
            </button>

        </div>

        <br><br>

        <button onclick="showPuzzleOne()">
            EXAMINE THE EVIDENCE
        </button>

    `;
}


function openDocument(number) {

    const documentData =
        caseData.documents[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            ${documentData.name}
        </p>

        <h1>${documentData.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${documentData.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterOne()">
            RETURN TO ARCHIVE
        </button>

    `;
}


function showPuzzleOne() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 01 / EVIDENCE ANALYSIS
        </p>

        <h1>THE FIRST CLUE</h1>

        <div class="divider"></div>

        <p>
            The three documents contain
            three different dates.
        </p>

        <br>

        <p>
            Arrange them in chronological order.
        </p>

        <br>

        <p class="subtitle">
            Enter the dates using DDMM format.
            Combine all three dates without spaces.
        </p>

        <br><br>

        <input
            type="text"
            id="password"
            placeholder="ENTER ACCESS CODE"
            maxlength="12"
        >

        <br><br>

        <button onclick="checkPuzzleOne()">
            VERIFY ANSWER
        </button>

        <p id="feedback"></p>

        <br>

        <button onclick="showChapterOne()">
            BACK TO DOCUMENTS
        </button>

    `;
}


function checkPuzzleOne() {

    const answer = document
        .getElementById("password")
        .value
        .trim()
        .replace(/\s/g, "");

    const feedback =
        document.getElementById("feedback");

    if (answer === "1410161018") {

        feedback.innerHTML =
            "ACCESS GRANTED. THE TIMELINE HAS BEEN RECONSTRUCTED.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterTwo, 1800);

    } else {

        feedback.innerHTML =
            "ACCESS DENIED. RE-EXAMINE THE DATES.";

        feedback.style.color = "#b56d63";

    }

}


function showChapterTwo() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 01 COMPLETED
        </p>

        <h1>NEW EVIDENCE FOUND</h1>

        <div class="divider"></div>

        <p class="subtitle">
            The timeline has been reconstructed.
        </p>

        <br><br>

        <p>
            However, the archive contains
            another document.
        </p>

        <br>

        <p>
            A conversation transcript
            dated 14 October.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 02 — THE LAST CONVERSATION
        </p>

        <button onclick="alert('Chapter 02 will be unlocked next.')">
            CONTINUE
        </button>

    `;

}

// ======================================
// CHAPTER 02 — THE LAST CONVERSATION
// ======================================

function showChapterTwo() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 02
        </p>

        <h1>THE LAST CONVERSATION</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Every conversation has two sides.
            Every silence has a reason.
        </p>

        <br><br>

        <p>
            The first investigation has revealed
            a conversation transcript.
        </p>

        <br>

        <p>
            Three records were recovered from
            the missing individual's phone.
        </p>

        <br>

        <p class="status">
            THREE NEW PIECES OF EVIDENCE
        </p>

        <button onclick="openChapterTwoDocument(0)">
            DOCUMENT 004 — MESSAGE TRANSCRIPT
        </button>

        <br><br>

        <button onclick="openChapterTwoDocument(1)">
            DOCUMENT 005 — CALL HISTORY
        </button>

        <br><br>

        <button onclick="openChapterTwoDocument(2)">
            DOCUMENT 006 — DEVICE REPORT
        </button>

        <br><br>

        <button onclick="showPuzzleTwo()">
            ANALYSE THE RECORDS
        </button>
    `;
}


const chapterTwoDocuments = [

    {
        title: "MESSAGE TRANSCRIPT",
        content: `
CASE FILE: 026-U

14 OCTOBER

20:09 — "Are you still awake?"

20:11 — "I need to tell you something."

20:14 — "Please, just answer me."

20:21 — MESSAGE STATUS: DELIVERED

20:23 — NO FURTHER MESSAGES

[ END OF TRANSCRIPT ]
        `
    },

    {
        title: "CALL HISTORY",
        content: `
RECOVERED PHONE RECORD

14 OCTOBER

20:16 — OUTGOING CALL
DURATION: 00:00
STATUS: UNANSWERED

20:17 — OUTGOING CALL
DURATION: 00:00
STATUS: UNANSWERED

20:24 — NO FURTHER CALL ACTIVITY

[ END OF RECORD ]
        `
    },

    {
        title: "DEVICE REPORT",
        content: `
TECHNICAL EXAMINATION

DEVICE: MOBILE PHONE
DATE: 14 OCTOBER

20:18 — DEVICE POWERED OFF

20:19 — NETWORK CONNECTION LOST

The device remained inactive
until it was recovered.

No further network activity
was recorded after disconnection.

[ END OF REPORT ]
        `
    }

];


function openChapterTwoDocument(number) {

    const doc = chapterTwoDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 00${number + 4}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterTwo()">
            RETURN TO EVIDENCE
        </button>
    `;
}


function showPuzzleTwo() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 02 / EVIDENCE ANALYSIS
        </p>

        <h1>THE IMPOSSIBLE MESSAGE</h1>

        <div class="divider"></div>

        <p>
            Examine the three records carefully.
        </p>

        <br>

        <p>
            The device report confirms that
            the phone was powered off at 20:18.
        </p>

        <br>

        <p>
            However, the message transcript
            contains an event that supposedly
            happened after that time.
        </p>

        <br>

        <p class="subtitle">
            At what time was the final message
            marked as delivered?
        </p>

        <br>

        <p>
            Enter your answer in HHMM format.
        </p>

        <br>

        <input
            type="text"
            id="passwordTwo"
            placeholder="ENTER FOUR-DIGIT CODE"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleTwo()">
            VERIFY EVIDENCE
        </button>

        <p id="feedbackTwo"></p>

        <br>

        <button onclick="showChapterTwo()">
            BACK TO EVIDENCE
        </button>
    `;
}


function checkPuzzleTwo() {

    const answer = document
        .getElementById("passwordTwo")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackTwo");

    if (answer === "2021") {

        feedback.innerHTML =
            "EVIDENCE VERIFIED. A NEW LEAD HAS BEEN DISCOVERED.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterTwoEnding, 1800);

    } else {

        feedback.innerHTML =
            "INCORRECT. CHECK THE MESSAGE TIMESTAMP AGAIN.";

        feedback.style.color = "#b56d63";
    }
}


function showChapterTwoEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 02 / INVESTIGATION UPDATE
        </p>

        <h1>THE CONTRADICTION</h1>

        <div class="divider"></div>

        <p>
            The phone was switched off at 20:18.
        </p>

        <br>

        <p>
            Yet the final message was marked
            as delivered at 20:21.
        </p>

        <br>

        <p>
            Someone, or something, does not
            fit the official timeline.
        </p>

        <br><br>

        <p class="subtitle">
            A final handwritten note was found
            inside the phone case.
        </p>

        <br>

        <p>
            "If you are reading this,
            you have already misunderstood
            what happened."
        </p>

        <br><br>

        <p class="status">
            CHAPTER 02 COMPLETED
        </p>

        <button onclick="showChapterThreeIntro()">
            CONTINUE INVESTIGATION
        </button>
    `;
}


function showChapterThreeIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 03
        </p>

        <h1>THE MISSING STATEMENT</h1>

        <div class="divider"></div>

        <p class="subtitle">
            The evidence tells one story.
            The silence tells another.
        </p>

        <br><br>

        <p>
            A witness has finally agreed
            to provide a statement.
        </p>

        <br>

        <p>
            But the statement contains
            a detail that was never
            mentioned in the original report.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 03 — NEW EVIDENCE PENDING
        </p>

        <button onclick="alert('Chapter 03 will be developed next.')">
            OPEN WITNESS FILE
        </button>
    `;
}

/* =====================================
   CHAPTER 03 — THE MISSING STATEMENT
===================================== */

// Replace the previous Chapter 03 placeholder

function showChapterThreeIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 03
        </p>

        <h1>THE MISSING STATEMENT</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Three witnesses. Three accounts.
            Only one timeline.
        </p>

        <br><br>

        <p>
            The investigation department has
            received three witness records.
        </p>

        <br>

        <p>
            All three witnesses were present
            near the archive on the night
            of the disappearance.
        </p>

        <br>

        <p class="status">
            WITNESS FILES — RESTRICTED ACCESS
        </p>

        <button onclick="openChapterThreeDocument(0)">
            DOCUMENT 007 — WITNESS A
        </button>

        <br><br>

        <button onclick="openChapterThreeDocument(1)">
            DOCUMENT 008 — WITNESS B
        </button>

        <br><br>

        <button onclick="openChapterThreeDocument(2)">
            DOCUMENT 009 — SECURITY LOG
        </button>

        <br><br>

        <button onclick="showPuzzleThree()">
            CROSS-EXAMINE THE STATEMENTS
        </button>
    `;
}


const chapterThreeDocuments = [

    {
        title: "WITNESS A — E. VALE",
        content: `
CONFIDENTIAL WITNESS STATEMENT

DATE: 19 OCTOBER

"I was working in the archive building
that evening.

I remember seeing someone carrying
a dark blue folder.

I cannot identify the person.

I left the building at approximately
21:05.

I did not return."

STATEMENT SIGNED:
E. VALE

[ END OF STATEMENT ]
        `
    },

    {
        title: "WITNESS B — M. CROSS",
        content: `
CONFIDENTIAL WITNESS STATEMENT

DATE: 19 OCTOBER

"I was responsible for the reception desk.

Nobody entered the east archive
after 21:00.

I am certain of this.

The building was quiet.
There was no unusual activity."

STATEMENT SIGNED:
M. CROSS

[ END OF STATEMENT ]
        `
    },

    {
        title: "SECURITY ACCESS LOG",
        content: `
BUILDING: NORTH ARCHIVE
DATE: 14 OCTOBER

ACCESS RECORD:

20:42 — EAST ARCHIVE — ENTRY
BADGE: 0317

21:04 — EAST ARCHIVE — ENTRY
BADGE: 0842

21:17 — EAST ARCHIVE — EXIT
BADGE: 0842

NO OTHER EXIT RECORDS FOUND.

NOTICE:

Badge 0842 was registered
to E. VALE.

[ END OF SECURITY LOG ]
        `
    }

];


function openChapterThreeDocument(number) {

    const doc = chapterThreeDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 00${number + 7}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterThreeIntro()">
            RETURN TO WITNESS FILES
        </button>
    `;
}


function showPuzzleThree() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 03 / INTERROGATION
        </p>

        <h1>THE FALSE ALIBI</h1>

        <div class="divider"></div>

        <p>
            Witness A claims to have left
            the building at approximately 21:05.
        </p>

        <br>

        <p>
            Witness B claims nobody entered
            the east archive after 21:00.
        </p>

        <br>

        <p>
            But the security log records
            an entry and an exit under
            E. Vale's registered badge.
        </p>

        <br>

        <p class="subtitle">
            At what exact time did E. Vale
            leave the east archive?
        </p>

        <br>

        <p>
            Enter the time using HHMM format.
        </p>

        <br>

        <input
            type="text"
            id="passwordThree"
            placeholder="ENTER FOUR-DIGIT CODE"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleThree()">
            SUBMIT FINDING
        </button>

        <p id="feedbackThree"></p>

        <br>

        <button onclick="showChapterThreeIntro()">
            BACK TO WITNESS FILES
        </button>
    `;
}


function checkPuzzleThree() {

    const answer = document
        .getElementById("passwordThree")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackThree");

    if (answer === "2117") {

        feedback.innerHTML =
            "STATEMENT DISPUTED. THE WITNESS RECORD DOES NOT MATCH.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterThreeEnding, 1800);

    } else {

        feedback.innerHTML =
            "INCORRECT. CHECK BADGE 0842 IN THE SECURITY LOG.";

        feedback.style.color = "#b56d63";
    }
}


function showChapterThreeEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 03 / CONFIDENTIAL FINDING
        </p>

        <h1>THE WITNESS LIED</h1>

        <div class="divider"></div>

        <p>
            E. Vale claimed to have left
            the building at 21:05.
        </p>

        <br>

        <p>
            The security log proves otherwise.
        </p>

        <br>

        <p>
            Badge 0842 recorded an exit
            at 21:17.
        </p>

        <br>

        <p>
            Someone remained inside
            the archive for twelve minutes
            longer than they admitted.
        </p>

        <br><br>

        <p class="subtitle">
            But why would a witness
            lie about something so small?
        </p>

        <br>

        <p>
            A handwritten message was found
            attached to the back of the log.
        </p>

        <br>

        <p>
            "The person you are looking for
            was not the only one who disappeared."
        </p>

        <br><br>

        <p class="status">
            CHAPTER 03 COMPLETED
        </p>

        <button onclick="showChapterFourIntro()">
            CONTINUE INVESTIGATION
        </button>
    `;
}


function showChapterFourIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 04
        </p>

        <h1>THE SECOND ABSENCE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            One missing person.
            One concealed identity.
            One unfinished conversation.
        </p>

        <br><br>

        <p>
            The investigation has uncovered
            a second individual connected
            to the case.
        </p>

        <br>

        <p>
            Their identity remains sealed.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 04 — FILE SEALED
        </p>

        <button onclick="alert('Chapter 04 will be developed next.')">
            OPEN SEALED FILE
        </button>
    `;
}

/* =====================================
   CHAPTER 04 — THE SECOND ABSENCE
===================================== */

function showChapterFourIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 04
        </p>

        <h1>THE SECOND ABSENCE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Every missing person leaves something behind.
        </p>

        <br><br>

        <p>
            The security records have revealed
            an unidentified access badge.
        </p>

        <br>

        <p>
            Badge 0317 entered the East Archive
            on the night of 14 October.
        </p>

        <br>

        <p>
            But no exit record was ever recovered.
        </p>

        <br>

        <p class="status">
            A SECOND IDENTITY HAS BEEN DISCOVERED
        </p>

        <button onclick="openChapterFourDocument(0)">
            DOCUMENT 010 — PERSONNEL FILE
        </button>

        <br><br>

        <button onclick="openChapterFourDocument(1)">
            DOCUMENT 011 — ACCESS REGISTER
        </button>

        <br><br>

        <button onclick="openChapterFourDocument(2)">
            DOCUMENT 012 — PRIVATE CORRESPONDENCE
        </button>

        <br><br>

        <button onclick="showPuzzleFour()">
            INVESTIGATE THE SECOND ABSENCE
        </button>
    `;
}


const chapterFourDocuments = [

    {
        title: "PERSONNEL FILE",
        content: `
NORTH ARCHIVE — STAFF RECORD

NAME: MARA VOSS
POSITION: ARCHIVE ASSISTANT
EMPLOYEE ID: 0317

LAST SCHEDULED SHIFT:
14 OCTOBER

STATUS:
EMPLOYMENT RECORD INACTIVE

LAST KNOWN WORKING LOCATION:
EAST ARCHIVE

NOTE:

Mara Voss was responsible for
maintaining restricted case files.

Her personnel record was sealed
three days after the incident.

[ END OF PERSONNEL FILE ]
        `
    },

    {
        title: "ACCESS REGISTER",
        content: `
NORTH ARCHIVE — ACCESS RECORD

DATE: 14 OCTOBER

20:42 — EAST ARCHIVE
BADGE: 0317
STATUS: ENTRY GRANTED

21:04 — EAST ARCHIVE
BADGE: 0842
STATUS: ENTRY GRANTED

21:17 — EAST ARCHIVE
BADGE: 0842
STATUS: EXIT RECORDED

IMPORTANT:

No exit record exists for badge 0317.

No equipment failure was reported
during the recording period.

[ END OF ACCESS REGISTER ]
        `
    },

    {
        title: "PRIVATE CORRESPONDENCE",
        content: `
RECOVERED LETTER
DATE UNKNOWN

"To whoever finds this,

Mara knew about the altered records.

She said the original files were
never supposed to be destroyed.

She wanted to report everything.

I told her to wait.

That was the last time
I spoke to her.

I should have told the truth."

NO SIGNATURE FOUND.

[ END OF LETTER ]
        `
    }

];


function openChapterFourDocument(number) {

    const doc = chapterFourDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 0${number + 10}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterFourIntro()">
            RETURN TO EVIDENCE
        </button>
    `;
}


function showPuzzleFour() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 04 / RECORD ANALYSIS
        </p>

        <h1>THE UNRECORDED EXIT</h1>

        <div class="divider"></div>

        <p>
            The personnel file identifies
            Mara Voss as employee 0317.
        </p>

        <br>

        <p>
            The access register confirms
            that badge 0317 entered
            the East Archive.
        </p>

        <br>

        <p>
            However, no exit was recorded.
        </p>

        <br>

        <p class="subtitle">
            At what exact time did Mara Voss
            enter the East Archive?
        </p>

        <br>

        <p>
            Use HHMM format.
        </p>

        <br>

        <input
            type="text"
            id="passwordFour"
            placeholder="ENTER FOUR-DIGIT CODE"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleFour()">
            VERIFY ACCESS RECORD
        </button>

        <p id="feedbackFour"></p>

        <br>

        <button onclick="showChapterFourIntro()">
            BACK TO EVIDENCE
        </button>
    `;
}


function checkPuzzleFour() {

    const answer = document
        .getElementById("passwordFour")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackFour");

    if (answer === "2042") {

        feedback.innerHTML =
            "IDENTITY CONFIRMED. THE SECOND ABSENCE IS REAL.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterFourEnding, 1800);

    } else {

        feedback.innerHTML =
            "ACCESS DENIED. RE-EXAMINE MARA'S ENTRY RECORD.";

        feedback.style.color = "#b56d63";
    }
}


function showChapterFourEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 04 / CONFIDENTIAL DISCOVERY
        </p>

        <h1>THE PERSONNEL FILE</h1>

        <div class="divider"></div>

        <p>
            The second individual has been identified.
        </p>

        <br>

        <p>
            MARA VOSS.
        </p>

        <br>

        <p>
            Her badge entered the East Archive
            at 20:42.
        </p>

        <br>

        <p>
            There is no recorded exit.
        </p>

        <br>

        <p>
            Her employment record was made
            inactive three days later.
        </p>

        <br><br>

        <p class="subtitle">
            Someone knew she was missing.
            Someone chose to close her file.
        </p>

        <br>

        <p>
            A final line was discovered
            on the reverse side of her personnel file:
        </p>

        <br>

        <p>
            "Ask who authorised the closure."
        </p>

        <br><br>

        <p class="status">
            CHAPTER 04 COMPLETED
        </p>

        <button onclick="showChapterFiveIntro()">
            CONTINUE INVESTIGATION
        </button>
    `;
}


function showChapterFiveIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 05
        </p>

        <h1>THE AUTHORISATION</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Every closed file has a signature.
            Every signature belongs to someone.
        </p>

        <br><br>

        <p>
            The investigation has reached
            the person who authorised
            Mara Voss's file closure.
        </p>

        <br>

        <p>
            Their name appears in a document
            that was never meant to be recovered.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 05 — FILE SEALED
        </p>

        <button onclick="alert('Chapter 05 will be developed next.')">
            OPEN AUTHORISATION FILE
        </button>
    `;
}

/* =====================================
   CHAPTER 05 — THE AUTHORISATION
===================================== */

function showChapterFiveIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 05
        </p>

        <h1>THE AUTHORISATION</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Every closed file has a signature.
            Every signature belongs to someone.
        </p>

        <br><br>

        <p>
            Three confidential records have
            been recovered from the administration
            department.
        </p>

        <br>

        <p>
            They concern the closure of
            Mara Voss's personnel file.
        </p>

        <br>

        <p class="status">
            ADMINISTRATIVE RECORDS — RESTRICTED
        </p>

        <button onclick="openChapterFiveDocument(0)">
            DOCUMENT 013 — CLOSURE ORDER
        </button>

        <br><br>

        <button onclick="openChapterFiveDocument(1)">
            DOCUMENT 014 — SIGNATURE REGISTRY
        </button>

        <br><br>

        <button onclick="openChapterFiveDocument(2)">
            DOCUMENT 015 — ACCESS AUDIT
        </button>

        <br><br>

        <button onclick="showPuzzleFive()">
            EXAMINE THE AUTHORISATION
        </button>
    `;
}


const chapterFiveDocuments = [

    {
        title: "CLOSURE ORDER",
        content: `
NORTH ARCHIVE
ADMINISTRATIVE ORDER

SUBJECT: MARA VOSS
FILE STATUS: CLOSED
DATE: 17 OCTOBER

AUTHORISED BY:
D. HALLOW

REFERENCE:
CLOSURE ORDER A-17

TIME OF APPROVAL:
18:40

REASON FOR CLOSURE:
UNSPECIFIED

The original handwritten signature
was not available for comparison.

[ END OF ORDER ]
        `
    },

    {
        title: "SIGNATURE REGISTRY",
        content: `
PERSONNEL ADMINISTRATION
SIGNATURE RECORD

NAME: DANIEL HALLOW
POSITION: FORMER DIRECTOR

EMPLOYMENT STATUS:
RESIGNED — 10 OCTOBER

REPLACEMENT:
ELIAS WREN

POSITION:
ACTING REGISTRAR

STAFF IDENTIFICATION:
0906

NOTE:

All authorisation requests after
10 October were to be processed
under the acting registrar's account.

[ END OF REGISTRY ]
        `
    },

    {
        title: "ACCESS AUDIT",
        content: `
SYSTEM AUDIT — CONFIDENTIAL

DATE: 17 OCTOBER

18:32 — PERSONNEL FILE ACCESSED
USER ID: 0906

18:37 — CLOSURE ORDER CREATED
USER ID: 0906

18:40 — CLOSURE ORDER APPROVED
USER ID: 0906

18:43 — PERSONNEL FILE SEALED
USER ID: 0906

WARNING:

The order carries the name
of Daniel Hallow.

The system records show that
the entire process was completed
under Elias Wren's account.

[ END OF AUDIT ]
        `
    }

];


function openChapterFiveDocument(number) {

    const doc = chapterFiveDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 0${number + 13}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterFiveIntro()">
            RETURN TO RECORDS
        </button>
    `;
}


let chapterFiveStage = 1;


function showPuzzleFive() {

    chapterFiveStage = 1;

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 05 / DIGITAL FORENSICS
        </p>

        <h1>THE BORROWED IDENTITY</h1>

        <div class="divider"></div>

        <p>
            The closure order carries
            Daniel Hallow's name.
        </p>

        <br>

        <p>
            However, the signature registry
            confirms that he resigned
            before the order was issued.
        </p>

        <br>

        <p class="subtitle">
            Stage One — Identify the account
            used to process the closure.
        </p>

        <br>

        <p>
            Enter the four-digit staff ID
            of the acting registrar.
        </p>

        <br>

        <input
            type="text"
            id="passwordFive"
            placeholder="ENTER STAFF ID"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleFive()">
            VERIFY IDENTITY
        </button>

        <p id="feedbackFive"></p>

        <br>

        <button onclick="showChapterFiveIntro()">
            BACK TO RECORDS
        </button>
    `;
}


function checkPuzzleFive() {

    const answer = document
        .getElementById("passwordFive")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackFive");

    if (chapterFiveStage === 1) {

        if (answer === "0906") {

            chapterFiveStage = 2;

            document.querySelector(".container").innerHTML = `

                <p class="case-number">
                    CHAPTER 05 / AUDIT VERIFICATION
                </p>

                <h1>ACCOUNT CONFIRMED</h1>

                <div class="divider"></div>

                <p>
                    The access audit confirms
                    that Elias Wren's account
                    processed the closure order.
                </p>

                <br>

                <p class="subtitle">
                    Stage Two — Verify the exact
                    approval time recorded by the system.
                </p>

                <br>

                <p>
                    Enter the approval time
                    in HHMM format.
                </p>

                <br>

                <input
                    type="text"
                    id="passwordFive"
                    placeholder="ENTER APPROVAL TIME"
                    maxlength="4"
                >

                <br><br>

                <button onclick="checkPuzzleFive()">
                    VERIFY TIMESTAMP
                </button>

                <p id="feedbackFive"></p>

                <br>

                <button onclick="showChapterFiveIntro()">
                    BACK TO RECORDS
                </button>
            `;

        } else {

            feedback.innerHTML =
                "IDENTITY NOT VERIFIED. CHECK THE SIGNATURE REGISTRY.";

            feedback.style.color = "#b56d63";
        }

    } else if (chapterFiveStage === 2) {

        if (answer === "1840") {

            document.querySelector(".container").innerHTML = `

                <p class="case-number">
                    CHAPTER 05 / EVIDENCE VERIFIED
                </p>

                <h1>TIMESTAMP CONFIRMED</h1>

                <div class="divider"></div>

                <p>
                    Both records have been verified.
                </p>

                <br>

                <p>
                    Elias Wren's account processed
                    the order at 18:40.
                </p>

                <br>

                <p class="status">
                    AUTHENTICATION SUCCESSFUL
                </p>

                <button onclick="showChapterFiveEnding()">
                    OPEN FINAL FINDING
                </button>
            `;

        } else {

            feedback.innerHTML =
                "TIMESTAMP REJECTED. CHECK THE ACCESS AUDIT.";

            feedback.style.color = "#b56d63";
        }
    }
}


function showChapterFiveEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 05 / CONFIDENTIAL FINDING
        </p>

        <h1>THE BORROWED SIGNATURE</h1>

        <div class="divider"></div>

        <p>
            Daniel Hallow had already resigned
            seven days before Mara Voss's
            file was closed.
        </p>

        <br>

        <p>
            Yet his name appeared
            on the closure order.
        </p>

        <br>

        <p>
            The system identifies
            Elias Wren as the account holder
            responsible for the operation.
        </p>

        <br>

        <p class="subtitle">
            Someone used a former director's
            identity to authorise the closure.
        </p>

        <br><br>

        <p>
            A recovered internal memo
            contains one final sentence:
        </p>

        <br>

        <p>
            "Do not investigate the disappearance.
            Investigate the person who reported it."
        </p>

        <br><br>

        <p class="status">
            CHAPTER 05 COMPLETED
        </p>

        <button onclick="showChapterSixIntro()">
            CONTINUE INVESTIGATION
        </button>
    `;
}


function showChapterSixIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 06
        </p>

        <h1>THE ORIGINAL REPORTER</h1>

        <div class="divider"></div>

        <p class="subtitle">
            The investigation has turned inward.
        </p>

        <br><br>

        <p>
            The original disappearance report
            was submitted by an individual
            whose identity was never verified.
        </p>

        <br>

        <p>
            The department has located
            the original submission.
        </p>

        <br>

        <p>
            Its author is about to become
            the most important person
            in this investigation.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 06 — ORIGINAL REPORT SEALED
        </p>

        <button onclick="alert('Chapter 06 will be developed next.')">
            OPEN ORIGINAL REPORT
        </button>
    `;
}

/* =====================================
   CHAPTER 06 — THE ORIGINAL REPORTER
===================================== */

function showChapterSixIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 06
        </p>

        <h1>THE ORIGINAL REPORTER</h1>

        <div class="divider"></div>

        <p class="subtitle">
            A report was filed before
            the disappearance was recorded.
        </p>

        <br><br>

        <p>
            The original submission has
            been recovered from an archived
            administrative server.
        </p>

        <br>

        <p>
            Three records have been released
            for further examination.
        </p>

        <br>

        <p class="status">
            ORIGINAL SUBMISSION — CLASSIFIED
        </p>

        <button onclick="openChapterSixDocument(0)">
            DOCUMENT 016 — ORIGINAL REPORT
        </button>

        <br><br>

        <button onclick="openChapterSixDocument(1)">
            DOCUMENT 017 — SUBMISSION RECEIPT
        </button>

        <br><br>

        <button onclick="openChapterSixDocument(2)">
            DOCUMENT 018 — REPORTER PROFILE
        </button>

        <br><br>

        <button onclick="showPuzzleSix()">
            TRACE THE ORIGINAL SUBMISSION
        </button>
    `;
}


const chapterSixDocuments = [

    {
        title: "ORIGINAL REPORT",
        content: `
NORTH ARCHIVE
INCIDENT REPORT — 026-U

SUBJECT:
UNAUTHORISED REMOVAL OF PERSONNEL FILE

REPORTED INDIVIDUAL:
MARA VOSS

DETAILS:

The reporter claims that Mara Voss
was last seen inside the East Archive.

The reporter further states that
her personnel file was deliberately
removed from the system.

DATE OF INCIDENT:
14 OCTOBER

REPORT STATUS:
PENDING VERIFICATION

[ END OF REPORT ]
        `
    },

    {
        title: "SUBMISSION RECEIPT",
        content: `
ADMINISTRATIVE SERVER
ORIGINAL SUBMISSION LOG

REFERENCE: 026-U

SUBMISSION DATE:
13 OCTOBER

SUBMISSION TIME:
23:48

SERVER RECEIPT:
CONFIRMED

REPORTER IDENTIFICATION:
WITHHELD

NOTE:

The report was submitted approximately
one day before the incident date
written in the report itself.

[ END OF RECEIPT ]
        `
    },

    {
        title: "REPORTER PROFILE",
        content: `
RECOVERED USER PROFILE

ACCOUNT TYPE:
EXTERNAL SUBMISSION

DISPLAY NAME:
N. ROWAN

ACCOUNT CREATED:
09 OCTOBER

LAST LOGIN:
13 OCTOBER — 23:41

ACCESS LOCATION:
UNVERIFIED

ACCOUNT STATUS:
DEACTIVATED

ADDITIONAL NOTE:

The account was deactivated
seven minutes after the original
incident report was submitted.

[ END OF PROFILE ]
        `
    }

];


function openChapterSixDocument(number) {

    const doc = chapterSixDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 0${number + 16}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterSixIntro()">
            RETURN TO RECORDS
        </button>
    `;
}


function showPuzzleSix() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 06 / DIGITAL INVESTIGATION
        </p>

        <h1>THE PREMATURE REPORT</h1>

        <div class="divider"></div>

        <p>
            The incident is dated 14 October.
        </p>

        <br>

        <p>
            However, the submission receipt
            shows that the report was filed
            before that date.
        </p>

        <br>

        <p>
            The investigator must establish
            when the original report
            was actually submitted.
        </p>

        <br>

        <p class="subtitle">
            Enter the submission date
            using DDMM format.
        </p>

        <br>

        <input
            type="text"
            id="passwordSix"
            placeholder="ENTER FOUR-DIGIT CODE"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleSix()">
            VERIFY SUBMISSION
        </button>

        <p id="feedbackSix"></p>

        <br>

        <button onclick="showChapterSixIntro()">
            BACK TO RECORDS
        </button>
    `;
}


function checkPuzzleSix() {

    const answer = document
        .getElementById("passwordSix")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackSix");

    if (answer === "1310") {

        feedback.innerHTML =
            "SUBMISSION VERIFIED. THE REPORT PREDATES THE INCIDENT.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterSixEnding, 1800);

    } else {

        feedback.innerHTML =
            "INCORRECT. CHECK THE ORIGINAL SUBMISSION RECEIPT.";

        feedback.style.color = "#b56d63";
    }
}


function showChapterSixEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 06 / CONFIDENTIAL DISCOVERY
        </p>

        <h1>THE REPORT CAME FIRST</h1>

        <div class="divider"></div>

        <p>
            The original report was submitted
            on 13 October at 23:48.
        </p>

        <br>

        <p>
            Yet the incident was dated
            14 October.
        </p>

        <br>

        <p>
            The reporter knew something
            before the official incident
            was supposed to have happened.
        </p>

        <br><br>

        <p class="subtitle">
            This was not a report
            written after a disappearance.
        </p>

        <br>

        <p>
            It may have been a warning.
        </p>

        <br>

        <p>
            The reporter's account was registered
            under the name N. Rowan.
        </p>

        <br>

        <p>
            A handwritten note was attached
            to the recovered server record:
        </p>

        <br>

        <p>
            "Find out who Rowan was
            before you decide what happened."
        </p>

        <br><br>

        <p class="status">
            CHAPTER 06 COMPLETED
        </p>

        <button onclick="showChapterSevenIntro()">
            CONTINUE INVESTIGATION
        </button>
    `;
}


function showChapterSevenIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 07
        </p>

        <h1>THE NAME BEHIND THE FILE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            A name can be hidden.
            A history is harder to erase.
        </p>

        <br><br>

        <p>
            The investigation team has located
            an archived correspondence file
            linked to the account N. Rowan.
        </p>

        <br>

        <p>
            The file contains a record
            that may connect every person
            involved in this case.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 07 — IDENTITY UNDER REVIEW
        </p>

        <button onclick="alert('Chapter 07 will be developed next.')">
            OPEN IDENTITY FILE
        </button>
    `;
}

/* =====================================
   CHAPTER 07 — THE NAME BEHIND THE FILE
===================================== */

function showChapterSevenIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 07
        </p>

        <h1>THE NAME BEHIND THE FILE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            A name can be hidden.
            A history is harder to erase.
        </p>

        <br><br>

        <p>
            The account N. Rowan has been
            traced to the North Archive
            personnel database.
        </p>

        <br>

        <p>
            Three additional records have
            been recovered.
        </p>

        <br>

        <p class="status">
            IDENTITY INVESTIGATION — CONFIDENTIAL
        </p>

        <button onclick="openChapterSevenDocument(0)">
            DOCUMENT 019 — ACCOUNT REGISTRATION
        </button>

        <br><br>

        <button onclick="openChapterSevenDocument(1)">
            DOCUMENT 020 — AUTHENTICATION LOG
        </button>

        <br><br>

        <button onclick="openChapterSevenDocument(2)">
            DOCUMENT 021 — RECOVERED DRAFT
        </button>

        <br><br>

        <button onclick="showPuzzleSeven()">
            VERIFY THE REPORTER'S IDENTITY
        </button>
    `;
}


const chapterSevenDocuments = [

    {
        title: "ACCOUNT REGISTRATION",
        content: `
NORTH ARCHIVE
EXTERNAL ACCOUNT REGISTRY

ACCOUNT NAME: N. ROWAN
CREATED: 09 OCTOBER

ACCOUNT TYPE:
TEMPORARY REPORTING ACCESS

REGISTRATION METHOD:
INTERNAL STAFF AUTHENTICATION

CREATING STAFF BADGE:
0317

ACCOUNT OWNER:
IDENTITY WITHHELD

NOTE:

The account was registered
using a staff credential
rather than an external identity.

[ END OF REGISTRATION ]
        `
    },

    {
        title: "AUTHENTICATION LOG",
        content: `
SYSTEM ACCESS AUDIT

DATE: 09 OCTOBER

08:14 — ACCOUNT REGISTRATION
BADGE: 0317

08:16 — REPORTING ACCESS ENABLED

08:19 — PERSONNEL DATABASE ACCESSED

08:22 — ACCOUNT LOGGED OUT

CREDENTIAL OWNER:
MARA VOSS

EMPLOYEE ID:
0317

[ END OF AUDIT ]
        `
    },

    {
        title: "RECOVERED DRAFT",
        content: `
UNSENT MESSAGE
AUTHOR: UNKNOWN
RECOVERED: ARCHIVE SERVER

"If my name disappears
from the personnel records,
do not assume that I left.

I submitted the report early
because I knew what they planned.

I could not explain everything
without putting someone else at risk.

There is one thing I need you
to understand:

I did not leave voluntarily."

NO RECIPIENT IDENTIFIED.

[ END OF DRAFT ]
        `
    }

];


function openChapterSevenDocument(number) {

    const doc = chapterSevenDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 0${number + 19}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterSevenIntro()">
            RETURN TO RECORDS
        </button>
    `;
}


function showPuzzleSeven() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 07 / IDENTITY VERIFICATION
        </p>

        <h1>THE HIDDEN AUTHOR</h1>

        <div class="divider"></div>

        <p>
            The account N. Rowan was created
            using an internal staff credential.
        </p>

        <br>

        <p>
            The authentication log identifies
            the credential owner.
        </p>

        <br>

        <p class="subtitle">
            Which employee badge was used
            to register the N. Rowan account?
        </p>

        <br>

        <p>
            Enter the four-digit badge number.
        </p>

        <br>

        <input
            type="text"
            id="passwordSeven"
            placeholder="ENTER BADGE NUMBER"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleSeven()">
            VERIFY IDENTITY
        </button>

        <p id="feedbackSeven"></p>

        <br>

        <button onclick="showChapterSevenIntro()">
            BACK TO RECORDS
        </button>
    `;
}


function checkPuzzleSeven() {

    const answer = document
        .getElementById("passwordSeven")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackSeven");

    if (answer === "0317") {

        feedback.innerHTML =
            "IDENTITY MATCH CONFIRMED. MARA VOSS IS LINKED TO N. ROWAN.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterSevenEnding, 1800);

    } else {

        feedback.innerHTML =
            "IDENTITY NOT VERIFIED. CHECK THE AUTHENTICATION LOG.";

        feedback.style.color = "#b56d63";
    }
}


function showChapterSevenEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 07 / IDENTITY REVEALED
        </p>

        <h1>THE REPORTER WAS MARA</h1>

        <div class="divider"></div>

        <p>
            The account N. Rowan was registered
            using Mara Voss's employee badge.
        </p>

        <br>

        <p>
            Mara was not simply the missing
            employee in the investigation.
        </p>

        <br>

        <p>
            She was also connected
            to the original report.
        </p>

        <br>

        <p class="subtitle">
            She reported her own disappearance
            before it happened.
        </p>

        <br><br>

        <p>
            The recovered draft contains
            one sentence that cannot
            be ignored:
        </p>

        <br>

        <p>
            "I did not leave voluntarily."
        </p>

        <br><br>

        <p>
            The investigation team has found
            one final item in the archived account.
        </p>

        <p>
            A private message.
        </p>

        <br>

        <p class="status">
            CHAPTER 07 COMPLETED
        </p>

        <button onclick="showChapterEightIntro()">
            OPEN PRIVATE MESSAGE
        </button>
    `;
}


function showChapterEightIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 08
        </p>

        <h1>THE UNSENT MESSAGE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Some messages are never delivered.
            Some explanations are never given.
        </p>

        <br><br>

        <p>
            The recovered account contains
            a private conversation
            between Mara Voss and an
            unidentified recipient.
        </p>

        <br>

        <p>
            The conversation was never
            included in the official report.
        </p>

        <br>

        <p>
            Its final message remains unopened.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 08 — PRIVATE CORRESPONDENCE
        </p>

        <button onclick="alert('Chapter 08 will be developed next.')">
            OPEN MESSAGE ARCHIVE
        </button>
    `;
}

/* =====================================
   CHAPTER 08 — THE UNSENT MESSAGE
===================================== */

function showChapterEightIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 08
        </p>

        <h1>THE UNSENT MESSAGE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            Some messages are never delivered.
            Some explanations are never given.
        </p>

        <br><br>

        <p>
            The recovered account contains
            a private conversation between
            Mara Voss and an unidentified recipient.
        </p>

        <br>

        <p>
            Three records have been extracted
            from the archived conversation.
        </p>

        <br>

        <p class="status">
            PRIVATE CORRESPONDENCE — RESTRICTED
        </p>

        <button onclick="openChapterEightDocument(0)">
            DOCUMENT 022 — CONVERSATION LOG
        </button>

        <br><br>

        <button onclick="openChapterEightDocument(1)">
            DOCUMENT 023 — DELETED MESSAGE
        </button>

        <br><br>

        <button onclick="openChapterEightDocument(2)">
            DOCUMENT 024 — DELIVERY REPORT
        </button>

        <br><br>

        <button onclick="showPuzzleEight()">
            RECONSTRUCT THE CONVERSATION
        </button>
    `;
}


const chapterEightDocuments = [

    {
        title: "CONVERSATION LOG",
        content: `
RECOVERED PRIVATE CHAT

14 OCTOBER

19:42 — MARA:
"I need to explain something."

19:45 — RECIPIENT:
"Not tonight."

19:51 — MARA:
"You deserve to know the truth."

20:03 — RECIPIENT:
"Please stop contacting me."

20:07 — MARA:
"I never intended for this to happen."

20:12 — MESSAGE STATUS:
READ

[ END OF CONVERSATION ]
        `
    },

    {
        title: "DELETED MESSAGE",
        content: `
RECOVERY STATUS: PARTIAL

DATE: 14 OCTOBER

TIME: 20:15

SENDER: MARA VOSS

RECIPIENT: UNKNOWN

RECOVERED TEXT:

"If you block me before I can explain,
you will only hear their version
of what happened.

I am asking for one conversation.
Nothing more."

MESSAGE STATUS:
DELETED BY SENDER

[ END OF RECOVERY ]
        `
    },

    {
        title: "DELIVERY REPORT",
        content: `
DEVICE COMMUNICATION AUDIT

14 OCTOBER

20:07 — MESSAGE SENT
20:12 — MESSAGE READ
20:15 — MESSAGE DELETED
20:18 — DEVICE DISCONNECTED

RECIPIENT ACCOUNT:

ACCOUNT STATUS:
ACTIVE

MESSAGE RESTRICTION:
UNKNOWN

NO RESPONSE WAS RECORDED
AFTER 20:12.

[ END OF REPORT ]
        `
    }

];


function openChapterEightDocument(number) {

    const doc = chapterEightDocuments[number];

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            EVIDENCE ARCHIVE / DOCUMENT 0${number + 22}
        </p>

        <h1>${doc.title}</h1>

        <div class="divider"></div>

        <p class="document-text">
            ${doc.content.replace(/\n/g, "<br>")}
        </p>

        <br><br>

        <button onclick="showChapterEightIntro()">
            RETURN TO RECORDS
        </button>
    `;
}


function showPuzzleEight() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 08 / COMMUNICATION ANALYSIS
        </p>

        <h1>THE LAST REQUEST</h1>

        <div class="divider"></div>

        <p>
            The deleted message was recovered
            from Mara's device.
        </p>

        <br>

        <p>
            The delivery report confirms
            the exact time it was recorded.
        </p>

        <br>

        <p class="subtitle">
            At what time was the deleted message
            originally sent?
        </p>

        <br>

        <p>
            Enter the time using HHMM format.
        </p>

        <br>

        <input
            type="text"
            id="passwordEight"
            placeholder="ENTER FOUR-DIGIT CODE"
            maxlength="4"
        >

        <br><br>

        <button onclick="checkPuzzleEight()">
            VERIFY TIMESTAMP
        </button>

        <p id="feedbackEight"></p>

        <br>

        <button onclick="showChapterEightIntro()">
            BACK TO RECORDS
        </button>
    `;
}


function checkPuzzleEight() {

    const answer = document
        .getElementById("passwordEight")
        .value
        .trim();

    const feedback =
        document.getElementById("feedbackEight");

    if (answer === "2015") {

        feedback.innerHTML =
            "TIMESTAMP VERIFIED. THE FINAL REQUEST HAS BEEN RECOVERED.";

        feedback.style.color = "#9cae8b";

        setTimeout(showChapterEightEnding, 1800);

    } else {

        feedback.innerHTML =
            "INCORRECT. CHECK THE DELETED MESSAGE RECORD.";

        feedback.style.color = "#b56d63";
    }
}


function showChapterEightEnding() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            CHAPTER 08 / PRIVATE FINDING
        </p>

        <h1>THE FINAL REQUEST</h1>

        <div class="divider"></div>

        <p>
            The recovered message was sent
            at 20:15.
        </p>

        <br>

        <p>
            Mara was asking for one conversation.
        </p>

        <br>

        <p>
            She was not asking for forgiveness.
            She was not demanding an answer.
        </p>

        <br>

        <p>
            She wanted the opportunity
            to explain what had happened.
        </p>

        <br><br>

        <p class="subtitle">
            But the recipient never responded.
        </p>

        <br>

        <p>
            The communication audit contains
            one final detail.
        </p>

        <br>

        <p>
            The recipient's account remained active.
        </p>

        <br><br>

        <p>
            This was not a case of a lost phone
            or a disconnected account.
        </p>

        <p>
            Someone was still there.
        </p>

        <br>

        <p class="status">
            CHAPTER 08 COMPLETED
        </p>

        <button onclick="showChapterNineIntro()">
            CONTINUE INVESTIGATION
        </button>
    `;
}


function showChapterNineIntro() {

    document.querySelector(".container").innerHTML = `

        <p class="case-number">
            INVESTIGATION DIVISION / CHAPTER 09
        </p>

        <h1>THE OTHER SIDE</h1>

        <div class="divider"></div>

        <p class="subtitle">
            A conversation is never
            just one person's story.
        </p>

        <br><br>

        <p>
            The recipient's account has
            finally been identified.
        </p>

        <br>

        <p>
            A private archive contains
            the messages that were never
            included in Mara's recovered records.
        </p>

        <br>

        <p>
            The investigation is now ready
            to examine the other side.
        </p>

        <br><br>

        <p class="status">
            CHAPTER 09 — RECIPIENT FILE SEALED
        </p>

        <button onclick="alert('Chapter 09 will be developed next.')">
            OPEN RECIPIENT FILE
        </button>
    `;
}

function showChapterNineIntro() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CONFIDENTIAL FILE NO. 026</p>

        <h1>CHAPTER 09</h1>

        <h2 style="font-family: 'Playfair Display'; color: #b49a70; font-weight: 400; margin: 20px 0;">
            THE OTHER SIDE
        </h2>

        <div class="divider"></div>

        <p style="color: #aaa18f; line-height: 2;">
            Every conversation has two sides.<br>
            Until now, you have only seen one.
        </p>

        <p style="margin-top: 25px; line-height: 2;">
            The recovered files contain a reference to a second archive.
            It was not stored under Mara Voss's name.
            Someone had kept a separate record of the same night.
        </p>

        <p style="margin-top: 25px; color: #b49a70;">
            Three documents have been recovered.
        </p>

        <button onclick="showChapterNine()">EXAMINE THE DOCUMENTS</button>
    `;
}

function showChapterNine() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">EVIDENCE ROOM — SECONDARY ARCHIVE</p>

        <h1>DOCUMENT 025</h1>

        <h2 style="color: #b49a70; font-family: 'Playfair Display'; font-weight: 400;">
            Recipient Account Record
        </h2>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Account Reference: R-0814<br>
            Account Created: 03 September<br>
            Last Active: 14 October, 20:18<br>
            Account Status: ACTIVE<br><br>
            Registered Name: WITHHELD<br>
            Contact Link: Mara Voss<br>
            Relationship Status: NOT RECORDED
        </p>

        <button onclick="showChapterNineDocTwo()">NEXT DOCUMENT</button>
    `;
}

function showChapterNineDocTwo() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">EVIDENCE ROOM — SECONDARY ARCHIVE</p>

        <h1>DOCUMENT 026</h1>

        <h2 style="color: #b49a70; font-family: 'Playfair Display'; font-weight: 400;">
            Recipient's Private Note
        </h2>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Recovered from a local draft folder.<br>
            Created: 14 October, 20:31<br>
            Last Edited: 20:36<br><br>

            "I have read everything.<br>
            I know what she wants me to say.<br>
            But I cannot keep explaining myself.<br>
            Not tonight."
        </p>

        <p style="color: #9b675c; margin-top: 20px;">
            No recipient name was attached to this note.
        </p>

        <button onclick="showChapterNineDocThree()">NEXT DOCUMENT</button>
    `;
}

function showChapterNineDocThree() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">EVIDENCE ROOM — SECONDARY ARCHIVE</p>

        <h1>DOCUMENT 027</h1>

        <h2 style="color: #b49a70; font-family: 'Playfair Display'; font-weight: 400;">
            Account Activity Log
        </h2>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            20:12 — Message read.<br>
            20:15 — Message deleted by sender.<br>
            20:18 — Recipient account active.<br>
            20:31 — Private note created.<br>
            20:36 — Private note edited.<br>
            20:44 — New privacy setting applied.<br><br>

            Setting Reference: P-04<br>
            Description: Restrict direct contact from selected account.
        </p>

        <button onclick="showChapterNinePuzzle()">OPEN INVESTIGATION QUESTION</button>
    `;
}

function showChapterNinePuzzle() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CHAPTER 09 — INVESTIGATION QUESTION</p>

        <h1>THE TIMELINE</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The recipient read the message at 20:12.
            A private note was created at 20:31.
            A privacy setting was applied at 20:44.
        </p>

        <p style="margin-top: 25px; color: #b49a70;">
            QUESTION
        </p>

        <p style="line-height: 2;">
            At what exact time was the restriction on direct contact applied?
        </p>

        <p style="margin-top: 20px; color: #aaa18f;">
            Enter your answer in HHMM format.
        </p>

        <input id="chapterNineAnswer" type="text" placeholder="Enter password"
            style="margin-top: 20px; padding: 12px; width: 80%; background: #111210; border: 1px solid #554b3b; color: #e5dfd2; font-family: 'Courier Prime'; text-align: center;">

        <br><br>

        <button onclick="checkChapterNine()">SUBMIT EVIDENCE</button>

        <p id="chapterNineFeedback" style="margin-top: 20px; color: #9b675c;"></p>
    `;
}

function checkChapterNine() {
    const answer = document.getElementById("chapterNineAnswer").value.trim();

    if (answer === "2044") {
        showChapterNineEnding();
    } else {
        document.getElementById("chapterNineFeedback").innerText =
            "Incorrect. Re-examine Document 027.";
    }
}

function showChapterNineEnding() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CHAPTER 09 — FINDING RECORDED</p>

        <h1>THE RESTRICTION</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The restriction was not caused by a disconnected device.
            It was applied deliberately.
        </p>

        <p style="line-height: 2; margin-top: 20px;">
            Someone had made a decision to limit contact.
            But the record does not explain why.
        </p>

        <p style="color: #b49a70; margin-top: 25px; font-style: italic;">
            A decision is not an explanation.
        </p>

        <button onclick="showChapterTenIntro()">CONTINUE INVESTIGATION</button>
    `;
}

function showChapterTenIntro() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CONFIDENTIAL FILE NO. 026</p>

        <h1>CHAPTER 10</h1>

        <p style="color: #b49a70; font-family: 'Playfair Display'; font-size: 22px;">
            THE FINAL RECORD
        </p>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The next file is sealed.
            Its contents may identify the person behind the restriction.
        </p>

        <p style="color: #aaa18f; margin-top: 20px;">
            Chapter 10 has not yet been opened.
        </p>
    `;
}

function showChapterTenIntro() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CONFIDENTIAL FILE NO. 026</p>

        <h1>CHAPTER 10</h1>

        <h2 style="font-family: 'Playfair Display'; color: #b49a70; font-weight: 400;">
            THE FINAL RECORD
        </h2>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The restriction was deliberate.
            The recipient was active.
            And someone had left behind a record that was never meant to be found.
        </p>

        <p style="margin-top: 25px; color: #aaa18f; line-height: 2;">
            The archive has recovered three final documents.
            One of them contains a name.
        </p>

        <button onclick="showChapterTenDocOne()">OPEN SEALED RECORD</button>
    `;
}

function showChapterTenDocOne() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">SEALED EVIDENCE — DOCUMENT 028</p>

        <h1>ACCOUNT CROSS-REFERENCE</h1>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Account Reference: R-0814<br>
            Secondary Reference: 0317<br>
            Match Status: CONFIRMED<br><br>

            Registered Account Holder:<br>
            <span style="color: #b49a70;">MARA VOSS</span><br><br>

            Warning: The account reference may have been reassigned.
            Historical ownership must be verified.
        </p>

        <button onclick="showChapterTenDocTwo()">NEXT DOCUMENT</button>
    `;
}

function showChapterTenDocTwo() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">SEALED EVIDENCE — DOCUMENT 029</p>

        <h1>HISTORICAL ACCOUNT AUDIT</h1>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Account Reference: R-0814<br><br>

            03 September — Account created.<br>
            09 September — Recovery email added.<br>
            14 October — Account accessed from registered device.<br>
            14 October — Privacy restriction applied.<br>
            15 October — Account credentials changed.<br><br>

            Recovery Email: [REDACTED]<br>
            Device Owner: NOT VERIFIED
        </p>

        <button onclick="showChapterTenDocThree()">NEXT DOCUMENT</button>
    `;
}

function showChapterTenDocThree() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">SEALED EVIDENCE — DOCUMENT 030</p>

        <h1>RECOVERED DRAFT</h1>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Draft created: 15 October<br>
            Status: Never sent<br><br>

            "I know you are waiting for an answer.<br><br>

            I have read your messages more than once.
            I did not forget what happened.
            I just don't know how to return to a conversation
            without reopening everything that came before it.<br><br>

            Maybe silence is easier.
            Maybe it is also unfair."
        </p>

        <p style="color: #9b675c; margin-top: 20px;">
            No sender identity was recovered.
        </p>

        <button onclick="showChapterTenPuzzle()">ANALYSE THE RECORDS</button>
    `;
}

function showChapterTenPuzzle() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CHAPTER 10 — FINAL VERIFICATION</p>

        <h1>THE CROSS-REFERENCE</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            Document 028 contains a secondary reference.
            Document 020 identified the owner of that employee badge.
        </p>

        <p style="margin-top: 25px; color: #b49a70;">
            QUESTION
        </p>

        <p style="line-height: 2;">
            What is the employee badge number connected to account R-0814?
        </p>

        <input id="chapterTenAnswer" type="text"
            placeholder="Enter badge number"
            style="margin-top: 20px; padding: 12px; width: 80%; background: #111210; border: 1px solid #554b3b; color: #e5dfd2; font-family: 'Courier Prime'; text-align: center;">

        <br><br>

        <button onclick="checkChapterTen()">SUBMIT EVIDENCE</button>

        <p id="chapterTenFeedback" style="margin-top: 20px; color: #9b675c;"></p>
    `;
}

function checkChapterTen() {
    const answer = document.getElementById("chapterTenAnswer").value.trim();

    if (answer === "0317") {
        showChapterTenEnding();
    } else {
        document.getElementById("chapterTenFeedback").innerText =
            "The cross-reference does not match. Review Documents 020 and 028.";
    }
}

function showChapterTenEnding() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CHAPTER 10 — VERIFICATION COMPLETE</p>

        <h1>THE NAME</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            Badge 0317 belongs to Mara Voss.
        </p>

        <p style="line-height: 2; margin-top: 20px;">
            But something is wrong.
            The account record identifies Mara as the recipient,
            while earlier documents show her sending messages to that same account.
        </p>

        <p style="color: #b49a70; margin-top: 25px; line-height: 2;">
            Either the records are incomplete,
            or someone has been using the same identity from both sides.
        </p>

        <button onclick="showChapterElevenIntro()">CONTINUE INVESTIGATION</button>
    `;
}

function showChapterElevenIntro() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CONFIDENTIAL FILE NO. 026</p>

        <h1>CHAPTER 11</h1>

        <p style="color: #b49a70; font-family: 'Playfair Display'; font-size: 22px;">
            THE UNANSWERED GOODBYE
        </p>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The evidence no longer points to a simple disappearance.
            It points to a conversation that neither side knew how to finish.
        </p>

        <p style="color: #aaa18f; margin-top: 20px;">
            Chapter 11 remains sealed.
        </p>
    `;
}

function showChapterElevenIntro() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CONFIDENTIAL FILE NO. 026</p>

        <h1>CHAPTER 11</h1>

        <h2 style="font-family: 'Playfair Display'; color: #b49a70; font-weight: 400;">
            THE UNANSWERED GOODBYE
        </h2>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The archive has been searched.
            The accounts have been examined.
            Yet the most important question remains unanswered.
        </p>

        <p style="margin-top: 25px; color: #aaa18f; line-height: 2;">
            Three personal records were recovered from a device
            that had not been included in the original investigation.
        </p>

        <button onclick="showChapterElevenDocOne()">OPEN PERSONAL RECORDS</button>
    `;
}

function showChapterElevenDocOne() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">PERSONAL ARCHIVE — DOCUMENT 031</p>

        <h1>THE CONVERSATION</h1>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Recovered conversation fragments:<br><br>

            [18:42] — "Are you alright?"<br><br>

            [18:49] — "I'm fine. Just tired."<br><br>

            [19:03] — "You haven't been yourself lately."<br><br>

            [19:17] — "I don't know what you expect me to say."<br><br>

            [19:25] — "I just want to understand."
        </p>

        <p style="color: #aaa18f; margin-top: 20px;">
            The remaining conversation was deleted.
        </p>

        <button onclick="showChapterElevenDocTwo()">NEXT DOCUMENT</button>
    `;
}

function showChapterElevenDocTwo() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">PERSONAL ARCHIVE — DOCUMENT 032</p>

        <h1>UNSENT LETTER</h1>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Saved as: untitled_draft.txt<br>
            Date: 16 October<br>
            Status: Never sent<br><br>

            "I don't think you did anything terrible.<br><br>

            I think we both kept waiting for the other person
            to understand something that was never properly explained.<br><br>

            I wanted space, but I never knew how to ask for it.
            And when you tried to reach me, I felt even more
            overwhelmed.<br><br>

            I should have said something.
            I know that."
        </p>

        <button onclick="showChapterElevenDocThree()">NEXT DOCUMENT</button>
    `;
}

function showChapterElevenDocThree() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">PERSONAL ARCHIVE — DOCUMENT 033</p>

        <h1>FINAL DEVICE NOTE</h1>

        <div class="divider"></div>

        <p style="text-align: left; line-height: 2;">
            Device owner: UNKNOWN<br>
            Date recovered: 19 October<br><br>

            A final note was found inside the device.
            No timestamp could be verified.<br><br>

            "Sometimes people leave because they no longer care.<br><br>

            Sometimes they leave because they care,
            but cannot deal with what staying requires.<br><br>

            And sometimes, the person left behind
            never gets to know which one it was."
        </p>

        <p style="color: #9b675c; margin-top: 20px;">
            END OF PERSONAL RECORDS.
        </p>

        <button onclick="showChapterElevenPuzzle()">CONTINUE</button>
    `;
}

function showChapterElevenPuzzle() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CHAPTER 11 — FINAL ANALYSIS</p>

        <h1>THE LAST DATE</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            Document 031 contains the original conversation.
            Document 032 contains the unsent letter.
        </p>

        <p style="margin-top: 25px; color: #b49a70;">
            QUESTION
        </p>

        <p style="line-height: 2;">
            On what date was the unsent letter saved?
        </p>

        <p style="color: #aaa18f;">
            Enter the date in DDMM format.
        </p>

        <input id="chapterElevenAnswer" type="text"
            placeholder="Enter date"
            style="margin-top: 20px; padding: 12px; width: 80%; background: #111210; border: 1px solid #554b3b; color: #e5dfd2; font-family: 'Courier Prime'; text-align: center;">

        <br><br>

        <button onclick="checkChapterEleven()">SUBMIT EVIDENCE</button>

        <p id="chapterElevenFeedback" style="margin-top: 20px; color: #9b675c;"></p>
    `;
}

function checkChapterEleven() {
    const answer = document.getElementById("chapterElevenAnswer").value.trim();

    if (answer === "1610") {
        showChapterElevenEnding();
    } else {
        document.getElementById("chapterElevenFeedback").innerText =
            "Incorrect. Re-examine Document 032.";
    }
}

function showChapterElevenEnding() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CHAPTER 11 — INVESTIGATION COMPLETE</p>

        <h1>NO FINAL EXPLANATION</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            The final document was saved on 16 October.
            Two days after the original conversation.
        </p>

        <p style="line-height: 2; margin-top: 20px;">
            There was no evidence of a final argument.
            No confirmed betrayal.
            No single event that could explain everything.
        </p>

        <p style="color: #b49a70; margin-top: 25px; font-style: italic; line-height: 2;">
            The case has documents.<br>
            It has dates.<br>
            It has a timeline.<br><br>
            But it still has no answer.
        </p>

        <button onclick="showFinalEpilogue()">OPEN THE FINAL FILE</button>
    `;
}

function showFinalEpilogue() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">CONFIDENTIAL FILE NO. 026</p>

        <h1>THE FINAL FILE</h1>

        <div class="divider"></div>

        <p style="line-height: 2;">
            Investigator, you have reached the end of the archive.
        </p>

        <p style="line-height: 2; margin-top: 20px;">
            But there is one final document.
            It was addressed to you.
        </p>

        <button onclick="showFinalQuestion()">OPEN DOCUMENT 034</button>
    `;
}

function showFinalQuestion() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">DOCUMENT 034 — PERSONAL AND CONFIDENTIAL</p>

        <h1>ONE LAST CONVERSATION</h1>

        <div class="divider"></div>

        <p style="font-family: 'Playfair Display'; font-style: italic; color: #aaa18f; line-height: 2;">
            No more clues. No more investigation.
            Just three questions that were never answered.
        </p>

        <div class="divider"></div>

        <p style="color: #b49a70; text-align: left; font-size: 11px; letter-spacing: 2px;">
            QUESTION 01
        </p>

        <h2 style="font-family: 'Playfair Display'; font-weight: 400; line-height: 1.6; text-align: left;">
            sazrem, why did you block me so suddenly? Just be honest. I'm not gonna get mad.
        </h2>

        <textarea id="finalAnswer1"
            placeholder="Your answer..."
            style="width: 100%; min-height: 120px; margin-top: 15px; padding: 12px; background: #111210; border: 1px solid #554b3b; color: #e5dfd2; font-family: 'Courier Prime'; line-height: 1.7; resize: vertical;"></textarea>

        <p style="text-align: right; color: #888; font-size: 11px;">
            Maximum 200 words
        </p>

        <div class="divider"></div>

        <p style="color: #b49a70; text-align: left; font-size: 11px; letter-spacing: 2px;">
            QUESTION 02
        </p>

        <h2 style="font-family: 'Playfair Display'; font-weight: 400; text-align: left;">
            Aku ada salah kah?
        </h2>

        <textarea id="finalAnswer2"
            placeholder="Your answer..."
            style="width: 100%; min-height: 120px; margin-top: 15px; padding: 12px; background: #111210; border: 1px solid #554b3b; color: #e5dfd2; font-family: 'Courier Prime'; line-height: 1.7; resize: vertical;"></textarea>

        <p style="text-align: right; color: #888; font-size: 11px;">
            Maximum 200 words
        </p>

        <div class="divider"></div>

        <p style="color: #b49a70; text-align: left; font-size: 11px; letter-spacing: 2px;">
            QUESTION 03
        </p>

        <h2 style="font-family: 'Playfair Display'; font-weight: 400; line-height: 1.6; text-align: left;">
            Kau okay kah juga nanti? Atau memang last sudah kita?
        </h2>

        <p style="color: #aaa18f; margin: 20px 0;">
            Choose one answer.
        </p>

        <div style="display: flex; justify-content: center; gap: 25px; margin: 25px 0;">
            <label style="cursor: pointer; color: #d5c6a9;">
                <input type="radio" name="finalChoice" value="YES">
                YES
            </label>

            <label style="cursor: pointer; color: #d5c6a9;">
                <input type="radio" name="finalChoice" value="NO">
                NO
            </label>
        </div>

        <p id="finalFeedback" style="color: #9b675c; margin: 20px 0;"></p>

        <button onclick="submitFinalAnswer()">SUBMIT FINAL ANSWERS</button>
    `;
}


async function submitFinalAnswer() {
    const answer1 = document.getElementById("finalAnswer1").value.trim();
    const answer2 = document.getElementById("finalAnswer2").value.trim();

    const choiceElement = document.querySelector('input[name="finalChoice"]:checked');
    const feedback = document.getElementById("finalFeedback");

    const countWords = text => text.split(/\s+/).filter(word => word.length > 0).length;

    if (!answer1 || !answer2 || !choiceElement) {
        feedback.innerText = "Please answer all three questions before continuing.";
        return;
    }

    if (countWords(answer1) > 200 || countWords(answer2) > 200) {
        feedback.innerText = "Each written answer must not exceed 200 words.";
        return;
    }

    const choice = choiceElement.value;

    feedback.innerText = "Submitting your answers...";

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({
                player: "Anonymous",
                answer1: answer1,
                answer2: answer2,
                answer3: choice
            })
        });

        showFinalEnding(answer1, answer2, choice);

    } catch (error) {
        feedback.innerText = "Submission could not be sent. Please try again.";
    }
}

function showFinalEnding(answer1, answer2, choice) {
    const choiceMessage = choice === "YES"
        ? "There may still be a chance for another conversation."
        : "Perhaps this really is where the story ends.";

    document.querySelector(".container").innerHTML = `
        <p class="case-number">DOCUMENT 034 — FINAL STATEMENT</p>

        <h1>THE LAST WORDS</h1>

        <div class="divider"></div>

        <p style="font-family: 'Playfair Display'; font-style: italic; color: #b49a70; line-height: 1.8;">
            These were the questions.
            These were the answers.
        </p>

        <div style="text-align: left; margin-top: 30px;">

            <p style="color: #b49a70; font-size: 11px; letter-spacing: 2px;">
                QUESTION 01
            </p>

            <p style="font-family: 'Playfair Display'; margin-top: 10px;">
                Why did you block me so suddenly?
            </p>

            <div style="background: #111210; border: 1px solid #554b3b; padding: 15px; margin: 15px 0 30px; white-space: pre-wrap; line-height: 1.8;">
                ${escapeFinalAnswer(answer1)}
            </div>

            <p style="color: #b49a70; font-size: 11px; letter-spacing: 2px;">
                QUESTION 02
            </p>

            <p style="font-family: 'Playfair Display'; margin-top: 10px;">
                Aku ada salah kah?
            </p>

            <div style="background: #111210; border: 1px solid #554b3b; padding: 15px; margin: 15px 0 30px; white-space: pre-wrap; line-height: 1.8;">
                ${escapeFinalAnswer(answer2)}
            </div>

            <p style="color: #b49a70; font-size: 11px; letter-spacing: 2px;">
                QUESTION 03
            </p>

            <p style="font-family: 'Playfair Display'; margin-top: 10px;">
                Kau okay kah juga nanti? Atau memang last sudah kita?
            </p>

            <p style="font-size: 25px; color: #b49a70; margin-top: 15px;">
                ${choice}
            </p>

            <p style="color: #aaa18f; line-height: 1.8;">
                ${choiceMessage}
            </p>

        </div>

        <div class="divider"></div>

        <h2 style="font-family: 'Playfair Display'; font-weight: 400; font-style: italic; line-height: 1.8;">
            Maybe all I ever wanted was an honest answer.
        </h2>

        <p style="color: #aaa18f; margin-top: 25px; line-height: 2;">
            Not every conversation gets a proper ending.
            But at least, this time, the questions were finally asked.
        </p>

        <p style="color: #b49a70; margin-top: 35px; letter-spacing: 3px;">
            END OF CASE FILE 026
        </p>

        <button onclick="location.reload()">RETURN TO BEGINNING</button>
    `;
}

var finalSubmittedAnswer1 = "";
var finalSubmittedAnswer2 = "";
var finalSubmittedChoice = "";

function submitFinalAnswer() {
    const answer1 = document.getElementById("finalAnswer1").value.trim();
    const answer2 = document.getElementById("finalAnswer2").value.trim();

    const choiceElement = document.querySelector('input[name="finalChoice"]:checked');
    const feedback = document.getElementById("finalFeedback");

    const countWords = text =>
        text.split(/\s+/).filter(word => word.length > 0).length;

    if (!answer1 || !answer2 || !choiceElement) {
        feedback.innerText =
            "Please answer all three questions before continuing.";
        return;
    }

    if (countWords(answer1) > 200 || countWords(answer2) > 200) {
        feedback.innerText =
            "Each written answer must not exceed 200 words.";
        return;
    }

    finalSubmittedAnswer1 = answer1;
    finalSubmittedAnswer2 = answer2;
    finalSubmittedChoice = choiceElement.value;

    showFinalLetter();
}

function showFinalLetter() {
    document.querySelector(".container").innerHTML = `
        <p class="case-number">DOCUMENT 035 — PERSONAL LETTER</p>

        <h1>ONE LAST THING...</h1>

        <div class="divider"></div>

        <p style="font-family: 'Playfair Display'; font-style: italic; color: #aaa18f; margin-bottom: 30px;">
            Before this case is closed, there is something left to say.
        </p>

        <div style="
            background: #111210;
            border: 1px solid #554b3b;
            padding: 25px;
            text-align: left;
            line-height: 2.1;
            font-size: 14px;
        ">
            Sorry memaksa, ku mau tau jah kenapa.

            Ku buat game ni sebab kau kali dak balas mesej ku sudah, jadi ku guna cara ini.

            Ku minta maaf kalau ada salah ku apa semua. Semoga ok kau di sana selalu.

            Ku harap dak menyusahkan kau lah. Sama ku harap kau explain, biarpun malas kau kali.

            Sorry.

            <p style="
                text-align: right;
                color: #b49a70;
                font-style: italic;
                margin-top: 30px;
            ">
                — aggang
            </p>
        </div>

        <div class="divider"></div>

        <p style="
            font-family: 'Playfair Display';
            font-style: italic;
            color: #aaa18f;
            line-height: 1.8;
        ">
            Some things are difficult to ask.
            Some answers are difficult to hear.
        </p>

        <button onclick="revealFinalEnding()">
            CLOSE THE CASE
        </button>
    `;
}

function revealFinalEnding() {
    showFinalEnding(
        finalSubmittedAnswer1,
        finalSubmittedAnswer2,
        finalSubmittedChoice
    );
}
