import React from 'react';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">
        <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold">Lorenz Carlo S. De Guzman</h1>
              <p className="mt-1 text-sm opacity-90">IT Support Specialist • Amazon Product Researcher • Data Entry</p>
            </div>
            <div className="text-right text-sm">
              <p>San Leonardo, Nueva Ecija, PH</p>
              <p className="mt-1">+63 926 3608 869</p>
              <p className="mt-1">lorenzcarlodg24@gmail.com</p>
            </div>
          </div>
        </header>

        <main className="p-8">
          {/* About */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">About Me</h2>
            <p className="leading-relaxed">
              I am an experienced IT Support Specialist with over 5 years of hands-on experience in hardware,
              software, and network troubleshooting. I currently provide full IT support for a BPO company,
              managing Google Workspace, ensuring stable LAN/WAN connections, and collaborating with U.S.-based
              engineers to maintain system performance and security.
            </p>
            <p className="mt-3 leading-relaxed">
              I also worked as a Remote Amazon Product Researcher, conducting market research and profitability
              analysis using tools like Keepa, SellerAmp, BuyBotPro, and FBA Multi-Tool. I bring a strong
              combination of on-site technical support and remote operational experience.
            </p>

            <div className="mt-4">
              <a
                href="sandbox:/mnt/data/Lorenz_CV.pdf"
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:opacity-90"
                download
              >
                Download CV (PDF)
              </a>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-4">Experience</h2>

            <article className="mb-4">
              <h3 className="font-semibold">IT Support — Ascendance BPO Inc.</h3>
              <p className="text-sm text-gray-600">Cabanatuan City, Nueva Ecija • Mar 2024 — Present</p>
              <ul className="mt-2 list-disc list-inside text-sm leading-relaxed">
                <li>Primary IT support for local office; collaborate with U.S.-based network engineers.</li>
                <li>Manage Google Workspace (user provisioning, access control, admin console).</li>
                <li>Maintain LAN/WAN stability, router/load balancer/switch configuration, and structured cabling.</li>
                <li>Provide 24/7 support coverage and day-to-day troubleshooting for hardware and software.</li>
              </ul>
            </article>

            <article className="mb-4">
              <h3 className="font-semibold">Amazon Product Researcher (Remote)</h3>
              <p className="text-sm text-gray-600">Remote • Sep 2021 — Jan 2024</p>
              <ul className="mt-2 list-disc list-inside text-sm leading-relaxed">
                <li>Conducted product sourcing, competitor analysis, and profitability assessment.</li>
                <li>Used Keepa, FBA Multi-Tool, BuyBotPro, and SellerAmp for data-driven decisions.</li>
              </ul>
            </article>

            <article className="mb-4">
              <h3 className="font-semibold">Hardware & Software Specialist — New Rural Bank of San Leonardo</h3>
              <p className="text-sm text-gray-600">Nueva Ecija • Feb 2019 — Aug 2021</p>
              <ul className="mt-2 list-disc list-inside text-sm leading-relaxed">
                <li>Provided hardware troubleshooting and OS/software installation across branches.</li>
                <li>Maintained inventories and documentation for compliance and audits.</li>
              </ul>
            </article>

            <article>
              <h3 className="font-semibold">Field Tech Support Engineer — Ideaserv System Inc.</h3>
              <p className="text-sm text-gray-600">Pampanga • Aug 2017 — Jan 2019</p>
              <ul className="mt-2 list-disc list-inside text-sm leading-relaxed">
                <li>Delivered third-party technical support for local and international clients in on-site assignments.</li>
              </ul>
            </article>
          </section>

          {/* Skills */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Skills</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <ul className="list-disc list-inside">
                <li>Hardware & Software Support</li>
                <li>Networking (LAN/WAN)</li>
                <li>Google Workspace Administration</li>
                <li>Router & Switch Configuration</li>
              </ul>
              <ul className="list-disc list-inside">
                <li>Troubleshooting & System Maintenance</li>
                <li>Amazon Product Research</li>
                <li>Data Analysis & Data Entry</li>
                <li>Documentation & Inventory Management</li>
              </ul>
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-xl font-semibold mb-3">Contact</h2>
            <p className="text-sm">Email: lorenzcarlodg24@gmail.com</p>
            <p className="text-sm">Phone/WhatsApp: +63 926 3608 869</p>
            <div className="mt-4">
              <a
                href="mailto:lorenzcarlodg24@gmail.com?subject=Job%20Opportunity"
                className="inline-block bg-green-600 text-white px-4 py-2 rounded-xl shadow hover:opacity-90"
              >
                Send Email
              </a>
            </div>
          </section>
        </main>

        <footer className="p-4 text-center text-xs text-gray-500">Built with ♥ • Portfolio generated from CV</footer>
      </div>
    </div>
  );
}
