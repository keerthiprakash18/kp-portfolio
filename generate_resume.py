import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.lib.enums import TA_CENTER, TA_RIGHT


def create_executive_resume(output_path: str) -> None:
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)

    # Single-page crisp executive layout (Letter: 612 x 792 pt)
    # Content width = 612 - 36 - 36 = 540 pt
    CONTENT_W = 544

    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=34,
        leftMargin=34,
        topMargin=22,
        bottomMargin=20,
        title="Keerthi Prakash T — Resume",
        author="Keerthi Prakash T",
        subject="Data Analyst | Business Intelligence | AI-Assisted Product Developer",
    )

    story = []

    PRIMARY = colors.HexColor("#0B1B3D")
    ACCENT = colors.HexColor("#1D4ED8")
    DARK_TEXT = colors.HexColor("#111827")
    MUTED = colors.HexColor("#4B5563")
    DIVIDER = colors.HexColor("#CBD5E1")

    title_style = ParagraphStyle(
        "DocTitle",
        fontName="Helvetica-Bold",
        fontSize=19.5,
        leading=22,
        alignment=TA_CENTER,
        textColor=PRIMARY,
    )

    tagline_style = ParagraphStyle(
        "Tagline",
        fontName="Helvetica-Bold",
        fontSize=9.3,
        leading=12,
        alignment=TA_CENTER,
        textColor=ACCENT,
    )

    contact_style = ParagraphStyle(
        "Contact",
        fontName="Helvetica",
        fontSize=8.3,
        leading=11.2,
        alignment=TA_CENTER,
        textColor=MUTED,
    )

    section_heading = ParagraphStyle(
        "SectionHeading",
        fontName="Helvetica-Bold",
        fontSize=9.4,
        leading=11.5,
        textColor=PRIMARY,
        spaceBefore=0,
        spaceAfter=1,
    )

    item_title = ParagraphStyle(
        "ItemTitle",
        fontName="Helvetica-Bold",
        fontSize=8.9,
        leading=11.2,
        textColor=DARK_TEXT,
    )

    right_meta = ParagraphStyle(
        "RightMeta",
        fontName="Helvetica-Bold",
        fontSize=8.1,
        leading=10.8,
        alignment=TA_RIGHT,
        textColor=MUTED,
    )

    body_style = ParagraphStyle(
        "Body",
        fontName="Helvetica",
        fontSize=8.35,
        leading=10.9,
        textColor=DARK_TEXT,
    )

    skill_label_style = ParagraphStyle(
        "SkillLabel",
        fontName="Helvetica-Bold",
        fontSize=8.35,
        leading=10.8,
        textColor=PRIMARY,
    )

    bullet_style = ParagraphStyle(
        "Bullet",
        fontName="Helvetica",
        fontSize=8.25,
        leading=10.45,
        textColor=DARK_TEXT,
        leftIndent=10,
        firstLineIndent=-6.5,
        spaceAfter=1.0,
    )

    def add_section_header(title: str) -> None:
        story.append(Spacer(1, 3.5))
        story.append(Paragraph(title.upper(), section_heading))
        story.append(HRFlowable(width="100%", thickness=0.9, color=PRIMARY, spaceBefore=0.5, spaceAfter=2.5))

    def add_two_col_header(left_html: str, right_html: str, right_w: int = 165) -> None:
        tbl = Table(
            [[Paragraph(left_html, item_title), Paragraph(right_html, right_meta)]],
            colWidths=[CONTENT_W - right_w, right_w],
        )
        tbl.setStyle(
            TableStyle(
                [
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 0.8),
                ]
            )
        )
        story.append(tbl)

    # 1. HEADER
    story.append(Paragraph("KEERTHI PRAKASH T", title_style))
    story.append(Spacer(1, 2))
    story.append(
        Paragraph(
            "Data Analyst &nbsp;|&nbsp; Business Intelligence &nbsp;|&nbsp; AI-Assisted Product Developer",
            tagline_style,
        )
    )
    story.append(Spacer(1, 4))
    contacts = (
        "Tamil Nadu, India &nbsp;&bull;&nbsp; "
        "<link href='tel:+916381981530' color='#374151'>+91 63819 81530</link> &nbsp;&bull;&nbsp; "
        "<link href='mailto:keerthiprakash.kp33@gmail.com' color='#1D4ED8'>keerthiprakash.kp33@gmail.com</link><br/>"
        "<link href='https://keerthiprakashportfolio.vercel.app' color='#1D4ED8'>keerthiprakashportfolio.vercel.app</link>"
        " &nbsp;&bull;&nbsp; "
        "<link href='https://linkedin.com/in/keerthiprakasht' color='#1D4ED8'>linkedin.com/in/keerthiprakasht</link>"
        " &nbsp;&bull;&nbsp; "
        "<link href='https://github.com/keerthiprakash18' color='#1D4ED8'>github.com/keerthiprakash18</link>"
    )
    story.append(Paragraph(contacts, contact_style))
    story.append(Spacer(1, 4))
    story.append(HRFlowable(width="100%", thickness=0.6, color=DIVIDER, spaceBefore=1, spaceAfter=2))

    # 2. PROFESSIONAL SUMMARY
    add_section_header("Professional Summary")
    summary_text = (
        "Analytical and product-focused <b>B.Tech AI &amp; Data Science</b> graduate (CARE College of Engineering, CGPA 7.29/10) "
        "with hands-on strength in <b>SQL, PostgreSQL, Python (Pandas, NumPy), Power BI, and Advanced Excel</b> for ETL workflows, "
        "KPI tracking, and executive reporting. Published author in <i>IJFMR</i> for an automated AI reporting pipeline that cut "
        "daily reporting turnaround by <b>70%+</b>. Experienced in building and scaling live full-stack and AI products — including "
        "<b>FC Arena</b> (<b>200+ players</b>), <b>MatchMind Hybrid</b>, and <b>Smart Expense Tracker V3</b>."
    )
    story.append(Paragraph(summary_text, body_style))

    # 3. TECHNICAL SKILLS
    add_section_header("Technical Skills")
    skills_data = [
        [
            Paragraph("Data &amp; BI Analytics:", skill_label_style),
            Paragraph(
                "SQL, PostgreSQL, MySQL, Power BI (DAX, Dashboards), Advanced Excel (Pivot Tables, XLOOKUP, Power Query), "
                "KPI &amp; MIS Reporting, Data Cleaning, Relational Schema Modeling.",
                body_style,
            ),
        ],
        [
            Paragraph("Python &amp; AI Systems:", skill_label_style),
            Paragraph(
                "Python, Pandas, NumPy, Exploratory Data Analysis (EDA), Anomaly Detection, NLP Summarization, "
                "Receipt OCR Pipelines, Firebase AI Logic (Gemini Nano / Cloud).",
                body_style,
            ),
        ],
        [
            Paragraph("Product Engineering:", skill_label_style),
            Paragraph(
                "React, Next.js, TypeScript, NestJS, Django REST Framework, Prisma ORM, Redis, JWT/2FA, "
                "Docker, Git &amp; GitHub Actions, Vercel, Railway, Capacitor Android.",
                body_style,
            ),
        ],
    ]
    skills_tbl = Table(skills_data, colWidths=[118, CONTENT_W - 118])
    skills_tbl.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 1.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 2.5),
            ]
        )
    )
    story.append(skills_tbl)

    # 4. EXPERIENCE & INTERNSHIPS
    add_section_header("Experience & Internships")

    add_two_col_header(
        "Data Science Intern &nbsp;|&nbsp; <font color='#1D4ED8'>Corizo EdTech Pvt Ltd</font>",
        "Aug 2025 &ndash; Sep 2025 &middot; Remote",
        right_w=160,
    )
    story.append(
        Paragraph(
            "&bull; Performed exploratory data analysis (EDA) on structured business datasets using Python (Pandas, NumPy) to identify engagement trends and operational bottlenecks.",
            bullet_style,
        )
    )
    story.append(
        Paragraph(
            "&bull; Designed dynamic Excel reporting templates with pivot tables, lookup formulas, and summary KPIs to communicate clear findings to mentors and stakeholders.",
            bullet_style,
        )
    )
    story.append(Spacer(1, 4))

    add_two_col_header(
        "Networking &amp; Systems Intern &nbsp;|&nbsp; <font color='#1D4ED8'>Kaashiv InfoTech</font>",
        "Aug 2024 &ndash; Sep 2024 &middot; Chennai",
        right_w=160,
    )
    story.append(
        Paragraph(
            "&bull; Configured network topologies, IP addressing, subnetting, and routing fundamentals while completing structured troubleshooting and technical documentation.",
            bullet_style,
        )
    )

    # 5. SELECTED PROJECTS
    add_section_header("Selected Projects")

    add_two_col_header(
        "FC Arena &ndash; Football Esports Tournament Platform &nbsp;<link href='https://fcarena.in' color='#1D4ED8'>[fcarena.in]</link>",
        "Next.js &middot; NestJS &middot; PostgreSQL &middot; Redis",
        right_w=190,
    )
    story.append(
        Paragraph(
            "&bull; Built and operate a live tournament platform serving <b>200+ competitive players</b> across SOLO, DUO, and TEAM modes, replacing manual spreadsheets and chat coordination.",
            bullet_style,
        )
    )
    story.append(
        Paragraph(
            "&bull; Engineered automated Round-Robin &amp; Knockout fixture scheduling, OTP auth, Match Center, anti-duplicate score validation, and Redis-cached live standings on PostgreSQL/Prisma.",
            bullet_style,
        )
    )
    story.append(Spacer(1, 2.5))

    add_two_col_header(
        "MatchMind Hybrid &ndash; Football Match Intelligence &nbsp;<link href='https://matchmind-hybrid.vercel.app' color='#1D4ED8'>[Live Demo]</link>",
        "Firebase AI Logic &middot; Gemini Nano &middot; JS",
        right_w=190,
    )
    story.append(
        Paragraph(
            "&bull; Developed a 50-event coaching analytics workspace (#BuildHybridAI 2026) combining on-device Gemini Nano with opt-in Cloud fallback and deterministic event signals.",
            bullet_style,
        )
    )
    story.append(
        Paragraph(
            "&bull; Added inference provenance receipts, formula-safe CSV export, Markdown coaching briefs, and automated Chromium CI + accessibility gates verifying Hybrid-to-Cloud fallback.",
            bullet_style,
        )
    )
    story.append(Spacer(1, 2.5))

    add_two_col_header(
        "Smart Expense Tracker V3 &ndash; Finance &amp; OCR App &nbsp;<link href='https://smart-expense-tracker-v3.vercel.app' color='#1D4ED8'>[Live Demo]</link>",
        "Django REST &middot; React &middot; PostgreSQL",
        right_w=190,
    )
    story.append(
        Paragraph(
            "&bull; Shipped a full-stack finance app with camera/image/PDF receipt OCR extracting merchant, amount, tax, GSTIN, and UPI reference directly into normalized PostgreSQL tables.",
            bullet_style,
        )
    )
    story.append(
        Paragraph(
            "&bull; Implemented category budgets, cash-flow dashboards, credit-card utilization, recurring rules, email/authenticator 2FA, CSV/JSON backups, PWA, and Capacitor Android packaging.",
            bullet_style,
        )
    )
    story.append(Spacer(1, 2.5))

    add_two_col_header(
        "Customer Shopping Behaviour Analysis &nbsp;<link href='https://github.com/keerthiprakash18/customer_shopping_behaviour_analysis' color='#1D4ED8'>[GitHub]</link>",
        "Python &middot; SQL &middot; Power BI",
        right_w=155,
    )
    story.append(
        Paragraph(
            "&bull; Built a reproducible end-to-end analytics pipeline spanning Python (Pandas) cleaning and EDA, PostgreSQL/MySQL KPI queries, interactive Power BI visuals, and stakeholder summary.",
            bullet_style,
        )
    )
    story.append(Spacer(1, 2.5))
    story.append(
        Paragraph(
            "<i>Additional builds:</i> <b>FairFlow AI</b> (<link href='https://github.com/keerthiprakash18/fairflow-ai' color='#1D4ED8'>GitHub</link> &ndash; PayPal AI Hackathon 2026, Gemini + PayPal Orders v2, zero NPM deps) &amp; "
            "<b>LUCIFER Assistant</b> (<link href='https://github.com/keerthiprakash18/LUCIFER-ASSISTANT' color='#1D4ED8'>GitHub</link> &ndash; voice-enabled desktop AI workspace for CSV/PDF reports &amp; reminders).",
            bullet_style,
        )
    )

    # 6. RESEARCH PUBLICATION
    add_section_header("Research Publication")
    add_two_col_header(
        "Smart Daily Report Automation System Using AI &nbsp;<link href='https://www.ijfmr.com/research-paper.php?id=72819' color='#1D4ED8'>[Paper]</link> &nbsp;<link href='https://www.ijfmr.com/papers/2026/2/72819.pdf' color='#1D4ED8'>[PDF]</link>",
        "IJFMR Vol. 8, Issue 2 &middot; Mar&ndash;Apr 2026",
        right_w=175,
    )
    story.append(
        Paragraph(
            "&bull; Published in <i>International Journal for Multidisciplinary Research</i> (E-ISSN: 2582-2160, <b>ID: IJFMR260272819</b>, co-authored at CARE College of Engineering).",
            bullet_style,
        )
    )
    story.append(
        Paragraph(
            "&bull; Built an AI daily reporting platform with voice-to-text input, real-time grammar correction, NLP report generation, Django backend, and export dashboard.",
            bullet_style,
        )
    )

    # 7. EDUCATION, PROGRAMS & CERTIFICATIONS
    add_section_header("Education, Programs & Certifications")
    add_two_col_header(
        "B.Tech &ndash; AI &amp; Data Science &nbsp;|&nbsp; <font color='#4B5563'>CARE College of Engineering, Trichy, TN</font>",
        "2022 &ndash; 2026 &middot; <font color='#1D4ED8'>CGPA: 7.29 / 10</font>",
        right_w=155,
    )
    story.append(Spacer(1, 1.5))
    story.append(
        Paragraph(
            "&bull; <b>Programs:</b> AccioJob Data Analytics (6-Month, Ongoing) &nbsp;&bull;&nbsp; PwC Business Analytics Program (2026, Ongoing)",
            bullet_style,
        )
    )
    story.append(
        Paragraph(
            "&bull; <b>Certifications:</b> Excel Analytics (Simplilearn, 2023) &nbsp;&bull;&nbsp; Data Science (Corizo, 2025) &nbsp;&bull;&nbsp; Networking (Kaashiv, 2024)",
            bullet_style,
        )
    )

    doc.build(story)
    print("Resume generated successfully at:", output_path)


if __name__ == "__main__":
    base_dir = os.path.dirname(os.path.abspath(__file__))
    create_executive_resume(os.path.join(base_dir, "public", "resume.pdf"))
