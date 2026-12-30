// Add a project or lab to the top of work. The order here is the display order.
// Required: type ("project" or "lab"), title, summary, url (public HTTPS).
// Optional: area, tools, label, source (HTTPS), notes, icon.
window.securityPortfolio = {
  name: "Sanjay Kumar Tummala",
  intro: "I’m Sanjay, a Computer Science graduate in Hyderabad. I use Wireshark to follow network traffic and Sysmon and Splunk to investigate Windows activity in lab environments.",
  email: "sanjaykumartummala@gmail.com",
  resume: "https://drive.google.com/file/d/1HjS7RgU5bsmbgRA_WjlezK-vCQRtqi5F/view",
  github: "https://github.com/sanjaykumar2607/CyberSecurity",
  linkedin: "https://www.linkedin.com/in/sanjaykumarcs/",
  work: [
    {
      type: "project",
      title: "Network traffic analysis",
      area: "Network monitoring",
      icon: "network",
      summary: "I captured traffic in a simulated LAN and compared TCP, UDP, DNS, ARP and ICMP packets to understand what each protocol contributed to a connection.",
      tools: ["Wireshark", "GNS3", "TCP/IP"],
      url: "https://drive.google.com/file/d/1qIqX9GfaFAdRUcTngLkrwFFdl7Od0L--/view",
      label: "View lab screenshot",
      notes: "I started with the capture point, then checked the source and destination addresses. I used the protocol and packet details to distinguish address resolution from traffic between hosts. The linked screenshot shows the LAN capture in Wireshark."
    },
    {
      type: "project",
      title: "Windows security monitoring",
      area: "Endpoint monitoring",
      icon: "screen",
      summary: "I set up a Windows monitoring lab and used Event Viewer, Sysmon and Splunk to connect process activity with the host, user and time of each event.",
      tools: ["Sysmon", "Splunk", "Event Viewer"],
      url: "https://sanjaykumar2607.github.io/networkportfolio/assets/images/security-projects/sp-02/security-workflow.svg",
      label: "View workflow diagram",
      notes: "I reviewed parent and child processes to understand what launched each application. I then used basic Splunk searches to review related records. The diagram illustrates the workflow. It contains no original event logs."
    },
    {
      type: "lab",
      title: "DHCP and ARP in Wireshark",
      area: "Packet analysis",
      icon: "pulse",
      summary: "I followed a DHCP lease exchange and compared it with ARP traffic to distinguish how a client obtains an IP address from how it learns a local hardware address.",
      tools: ["Wireshark", "DHCP", "ARP"],
      url: "https://drive.google.com/file/d/1LZS4ephjSci1M9IrKTK-pa0a542yrAoA/view",
      label: "View lab screenshot",
      notes: "I traced Discover, Offer, Request and Acknowledge in sequence and compared the acknowledged address with the router’s lease record. I also looked at the address mapping in the ARP exchange."
    },
    {
      type: "lab",
      title: "Windows sign-in events",
      area: "Log analysis",
      icon: "logs",
      summary: "I compared Windows Security events 4624 and 4625 to distinguish successful and failed sign-ins and reviewed the account and time attached to each record.",
      tools: ["Windows", "Event Viewer"],
      url: "https://sanjaykumar2607.github.io/networkportfolio/assets/images/security-projects/sp-02/event-viewer.svg",
      label: "View event illustration",
      notes: "I used the event ID to establish the outcome, then checked the account and timestamp for context. A failed sign-in alone does not establish malicious activity. The link opens an illustration of Event Viewer."
    }
  ],
  volunteer: {
    role: "Cybercrime awareness volunteer",
    organization: "WingCode Partner / CyberHelps",
    dates: "January – February 2026",
    description: "I helped explain cybercrime reporting procedures, prepared awareness materials and researched suspected impersonation using public information. Individual case details remain private."
  },
  courses: [
    ["Introduction to Cybersecurity", "Cisco Networking Academy"],
    ["SOC Analyst Strong Foundations", "Udemy"],
    ["Threat Intelligence Analyst", "arcX"],
    ["Linux 101: Fundamentals", "TCM Security"]
  ],
  training: "https://sanjaykumar2607.github.io/networkportfolio/#courses"
};
