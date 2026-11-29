(() => {

    const root = document.querySelector("#logistisk-vekst");
    if (!root) return;

    const canvas = root.querySelector("#lvCanvas");
    const ctx = canvas.getContext("2d");


    // HTML-elementer

    const sliderN = root.querySelector("#lvN");
    const sliderA = root.querySelector("#lvA");
    const sliderK = root.querySelector("#lvK");

    const verdiN = root.querySelector("#lvNVerdi");
    const verdiA = root.querySelector("#lvAVerdi");
    const verdiK = root.querySelector("#lvKVerdi");

    const funksjonsuttrykk =
        root.querySelector("#lvFunksjonsuttrykk");


    // Canvas med høy oppløsning

    const scale = 2;

    const W = canvas.width / scale;
    const H = canvas.height / scale;

    ctx.scale(scale, scale);


    // ----------------------------------------
    // KOORDINATSYSTEM
    // ----------------------------------------

    const xMin = 0;
    const xMax = 30;

    const yMin = 0;
    const yMax = 110;

    const venstre = 45;
    const hoyre = W - 25;

    const topp = 15;
    const bunn = H - 30;

    const xSkala =
        (hoyre - venstre) / (xMax - xMin);

    const ySkala =
        (bunn - topp) / (yMax - yMin);


    // Farger

    const grafFarge = "#2563eb";
    const asymptoteFarge = "#dc2626";

    const akseFarge = "#334155";
    const rutenettFarge = "#e2e8f0";


    // ----------------------------------------
    // KOORDINATER
    // ----------------------------------------

    function X(x) {

        return venstre + (x - xMin) * xSkala;
    }

    function Y(y) {

        return bunn - (y - yMin) * ySkala;
    }


    // ----------------------------------------
    // LOGISTISK FUNKSJON
    // ----------------------------------------

    function f(x, N, a, k) {

        return N / (1 + a * Math.exp(-k * x));
    }


    // ----------------------------------------
    // FORMATER TALL
    // ----------------------------------------

    function formatTall(tall) {

        return tall.toLocaleString("nb-NO", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });
    }


    // ----------------------------------------
    // TEGN LINJE
    // ----------------------------------------

    function tegnLinje(x1, y1, x2, y2, farge, bredde) {

        ctx.strokeStyle = farge;
        ctx.lineWidth = bredde;

        ctx.beginPath();

        ctx.moveTo(X(x1), Y(y1));
        ctx.lineTo(X(x2), Y(y2));

        ctx.stroke();
    }


    // ----------------------------------------
    // TEGN RUTENETT
    // ----------------------------------------

    function tegnRutenett() {

        // Vertikale linjer

        for (let x = 0; x <= xMax; x += 2) {

            tegnLinje(
                x, yMin,
                x, yMax,
                rutenettFarge, 0.8
            );
        }


        // Horisontale linjer

        for (let y = 0; y <= yMax; y += 10) {

            tegnLinje(
                xMin, y,
                xMax, y,
                rutenettFarge, 0.8
            );
        }
    }


    // ----------------------------------------
    // TEGN AKSER
    // ----------------------------------------

    function tegnAkser() {

        // x-aksen

        tegnLinje(
            xMin, 0,
            xMax, 0,
            akseFarge, 1.5
        );


        // y-aksen

        tegnLinje(
            0, yMin,
            0, yMax,
            akseFarge, 1.5
        );


        // Pilspiss på x-aksen

        ctx.fillStyle = akseFarge;

        ctx.beginPath();

        ctx.moveTo(X(xMax), Y(0));

        ctx.lineTo(
            X(xMax) - 9,
            Y(0) - 4
        );

        ctx.lineTo(
            X(xMax) - 9,
            Y(0) + 4
        );

        ctx.closePath();
        ctx.fill();


        // Pilspiss på y-aksen

        ctx.beginPath();

        ctx.moveTo(X(0), Y(yMax));

        ctx.lineTo(
            X(0) - 4,
            Y(yMax) + 9
        );

        ctx.lineTo(
            X(0) + 4,
            Y(yMax) + 9
        );

        ctx.closePath();
        ctx.fill();


        // Aksenavn

        ctx.font = "italic 17px Georgia";

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";

        ctx.fillText(
            "x",
            X(xMax) - 10,
            Y(0) - 12
        );

        ctx.fillText(
            "y",
            X(0) + 12,
            Y(yMax) + 12
        );
    }


    // ----------------------------------------
    // TALL PÅ AKSENE
    // ----------------------------------------

    function tegnTall() {

        ctx.fillStyle = akseFarge;
        ctx.font = "13px Arial";


        // x-aksen

        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        for (let x = 2; x <= xMax; x += 2) {

            ctx.fillText(
                x,
                X(x),
                Y(0) + 8
            );
        }


        // y-aksen

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (let y = 10; y <= 100; y += 10) {

            ctx.fillText(
                y,
                X(0) - 8,
                Y(y)
            );
        }


        // Origo

        ctx.fillText(
            "0",
            X(0) - 8,
            Y(0) + 12
        );
    }


    // ----------------------------------------
    // TEGN HORISONTAL ASYMPTOTE
    // ----------------------------------------

    function tegnAsymptote(N) {

        ctx.save();

        ctx.setLineDash([7, 5]);

        tegnLinje(
            xMin, N,
            xMax, N,
            asymptoteFarge, 1.5
        );

        ctx.restore();


        // Likning for asymptoten

        ctx.fillStyle = asymptoteFarge;

        ctx.font = "16px Georgia";

        ctx.textAlign = "right";
        ctx.textBaseline = "bottom";

        ctx.fillText(
            "y = " + formatTall(N),
            X(xMax) - 8,
            Y(N) - 6
        );
    }


    // ----------------------------------------
    // TEGN LOGISTISK GRAF
    // ----------------------------------------

    function tegnGraf(N, a, k) {

        ctx.save();


        // Begrens grafen til koordinatsystemet

        ctx.beginPath();

        ctx.rect(
            venstre,
            topp,
            hoyre - venstre,
            bunn - topp
        );

        ctx.clip();


        // Grafens utseende

        ctx.strokeStyle = grafFarge;
        ctx.lineWidth = 3;
        ctx.lineJoin = "round";

        ctx.beginPath();

        const antallPunkter = 1200;

        for (let i = 0; i <= antallPunkter; i++) {

            const x =
                xMin + i / antallPunkter * (xMax - xMin);

            const y = f(x, N, a, k);

            if (i === 0) {

                ctx.moveTo(X(x), Y(y));

            } else {

                ctx.lineTo(X(x), Y(y));
            }
        }

        ctx.stroke();

        ctx.restore();
    }


    // ----------------------------------------
    // OPPDATER FUNKSJONSUTTRYKKET
    // ----------------------------------------

    function oppdaterUttrykk(N, a, k) {

        // Utelat koeffisienter som er lik 1

        const aLedd =
            a === 1
                ? ""
                : formatTall(a) + " · ";

        const kLedd =
            k === 1
                ? ""
                : formatTall(k);


        funksjonsuttrykk.innerHTML = `

            <span><i>f</i>(<i>x</i>) =</span>

            <span class="lv-brok">

                <span class="lv-teller">
                    ${formatTall(N)}
                </span>

                <span class="lv-nevner">
                    1 + ${aLedd}<i>e</i><sup>−${kLedd}<i>x</i></sup>
                </span>

            </span>
        `;
    }


    // ----------------------------------------
    // TEGN HELE SIMULERINGEN
    // ----------------------------------------

    function draw() {

        const N = Number(sliderN.value);
        const a = Number(sliderA.value);
        const k = Number(sliderK.value);


        // Oppdater verdiene ved gliderne

        verdiN.textContent = formatTall(N);
        verdiA.textContent = formatTall(a);
        verdiK.textContent = formatTall(k);


        // Oppdater funksjonsuttrykket

        oppdaterUttrykk(N, a, k);


        // Tøm canvas

        ctx.clearRect(0, 0, W, H);


        // Tegn koordinatsystemet

        tegnRutenett();
        tegnAkser();
        tegnTall();


        // Tegn asymptote og graf

        tegnAsymptote(N);
        tegnGraf(N, a, k);
    }


    // ----------------------------------------
    // HENDELSER
    // ----------------------------------------

    sliderN.addEventListener("input", draw);
    sliderA.addEventListener("input", draw);
    sliderK.addEventListener("input", draw);


    // Starttilstand

    draw();

})();