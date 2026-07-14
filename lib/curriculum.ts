export type Topic = {
  slug: string;
  title: string;
  description: string;
  minutes: number;
};

export type Unit = {
  id: number;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  color: string;
  topics: Topic[];
};

const topic = (slug: string, title: string, description: string, minutes = 12): Topic => ({
  slug,
  title,
  description,
  minutes,
});

export const units: Unit[] = [
  {
    id: 1,
    slug: "unit-1",
    eyebrow: "Foundations",
    title: "Network Fundamentals",
    description: "Architecture, layered protocols, network devices, transmission media, and signal representation.",
    color: "#2563eb",
    topics: [
      topic("introduction", "Introduction", "What networks are and how they connect the digital world.", 11),
      topic("goals", "Goals of Networking", "Resource sharing, reliability, scale, and communication."),
      topic("applications", "Applications", "The services and systems that depend on networks."),
      topic("categories", "Network Categories", "PAN, LAN, MAN, WAN, and the scope they cover."),
      topic("internet", "The Internet", "How autonomous networks form a global system."),
      topic("isp", "Internet Service Providers", "Access, transit, peering, and the ISP hierarchy."),
      topic("architecture", "Network Architecture", "Client-server, peer-to-peer, and hybrid designs."),
      topic("protocols", "Protocols", "Rules that make distributed communication possible."),
      topic("standards", "Standards", "Why interoperable networks need shared specifications."),
      topic("osi-model", "OSI Model", "Seven layers that turn communication into manageable responsibilities.", 18),
      topic("tcp-ip-model", "TCP/IP Model", "The practical protocol suite that powers the Internet.", 16),
      topic("network-devices", "Network Devices", "Hubs, switches, routers, gateways, and access points."),
      topic("physical-layer", "Physical Layer", "Bits, signals, interfaces, and transmission constraints."),
      topic("topology", "Network Topologies", "Bus, ring, star, mesh, and hybrid structures."),
      topic("transmission-media", "Transmission Media", "Copper, fiber, and wireless channels."),
      topic("encoding", "Encoding", "Representing digital data as transmittable signals."),
    ],
  },
  {
    id: 2,
    slug: "unit-2",
    eyebrow: "Delivery",
    title: "Data Link & Network Layer",
    description: "Framing, local delivery, logical addressing, IP services, and routing between networks.",
    color: "#0284c7",
    topics: [
      topic("data-link-layer", "Data Link Layer", "Node-to-node delivery, framing, and link reliability."),
      topic("framing", "Framing", "Boundaries that organize a continuous stream of bits."),
      topic("error-detection", "Error Detection", "Detecting corruption introduced by noisy channels."),
      topic("crc", "Cyclic Redundancy Check", "Polynomial division for strong burst-error detection.", 15),
      topic("checksum", "Checksum", "A lightweight integrity check used across protocols."),
      topic("flow-control", "Flow Control", "Keeping a fast sender from overwhelming a receiver."),
      topic("sliding-window", "Sliding Window", "Pipelining frames while preserving reliability.", 16),
      topic("mac", "Media Access Control", "Sharing a medium and identifying local interfaces."),
      topic("lan", "Local Area Networks", "Ethernet-based communication within a limited area."),
      topic("network-layer", "Network Layer", "Logical addressing and delivery across networks."),
      topic("ip", "Internet Protocol", "Connectionless packet delivery across internetworks."),
      topic("cidr", "CIDR & Subnetting", "Flexible prefixes, address allocation, and route aggregation.", 19),
      topic("arp", "ARP", "Resolving IPv4 addresses to local hardware addresses."),
      topic("rarp", "RARP", "Legacy hardware-to-protocol address resolution."),
      topic("dhcp", "DHCP", "Automatic host configuration through DORA."),
      topic("icmp", "ICMP", "Control, diagnostics, and network-layer error reporting."),
      topic("routing", "Routing", "Choosing paths through an interconnected network.", 18),
      topic("ipv6", "IPv6", "A larger address space and a cleaner packet header."),
    ],
  },
  {
    id: 3,
    slug: "unit-3",
    eyebrow: "End to end",
    title: "Transport Layer",
    description: "Process-to-process delivery, ports, reliability, flow control, congestion, and quality of service.",
    color: "#0f766e",
    topics: [
      topic("transport-layer", "Transport Layer", "Process-to-process communication and end-to-end service."),
      topic("udp", "UDP", "Fast, connectionless datagrams with minimal overhead."),
      topic("tcp", "TCP", "Reliable, ordered, congestion-aware byte streams.", 19),
      topic("ports", "Port Numbers", "Logical endpoints that identify application processes."),
      topic("sockets", "Sockets", "The programming interface between apps and transport."),
      topic("multiplexing", "Multiplexing", "Many application conversations over one host."),
      topic("transport-flow-control", "Transport Flow Control", "Receiver-driven control with advertised windows."),
      topic("congestion-control", "Congestion Control", "Protecting the network from excessive offered load.", 17),
      topic("qos", "Quality of Service", "Latency, bandwidth, jitter, loss, and traffic treatment."),
    ],
  },
  {
    id: 4,
    slug: "unit-4",
    eyebrow: "Applications",
    title: "Application Layer & Security",
    description: "Application protocols, Internet services, network management, compression, and cryptography.",
    color: "#4f46e5",
    topics: [
      topic("dns", "Domain Name System", "Distributed name resolution from domains to addresses.", 17),
      topic("www", "World Wide Web", "Documents, hyperlinks, browsers, and web servers."),
      topic("http", "HTTP", "The request-response protocol behind the web.", 16),
      topic("https", "HTTPS", "HTTP protected by TLS authentication and encryption."),
      topic("ftp", "FTP", "Separate control and data channels for file transfer."),
      topic("email", "Email Architecture", "Agents and servers that deliver Internet mail."),
      topic("smtp", "SMTP", "Store-and-forward transfer of outgoing email."),
      topic("pop3", "POP3", "Simple mailbox download and offline access."),
      topic("imap", "IMAP", "Server-synchronized mailbox management."),
      topic("ssh", "SSH", "Secure remote login, commands, and tunneling."),
      topic("network-management", "Network Management", "Monitoring, configuration, and fault response."),
      topic("compression", "Compression", "Reducing transmitted data through redundancy removal."),
      topic("cryptography", "Cryptography", "Confidentiality, integrity, authentication, and trust.", 19),
    ],
  },
];

export const allTopics = units.flatMap((unit) =>
  unit.topics.map((entry) => ({ ...entry, unit }))
);

export const specialPages = [
  { slug: "important-questions", title: "Important Questions", description: "Questions grouped by expected answer length and marks." },
  { slug: "interview-questions", title: "Interview Questions", description: "Concept checks and practical discussion prompts." },
  { slug: "cheat-sheets", title: "Cheat Sheets", description: "Compact references for recurring concepts and values." },
  { slug: "glossary", title: "Glossary", description: "Clear definitions for essential networking terms." },
  { slug: "quiz", title: "Unit Quizzes", description: "Recall questions with answers shown after submission." },
  { slug: "flashcards", title: "Flashcards", description: "Short references for protocols, layers, devices, ports, and routing." },
  { slug: "about", title: "About", description: "Background and scope of this personal notes collection." },
];

export const validSections = [...units.map((unit) => unit.slug), ...specialPages.map((page) => page.slug)];

export function findTopic(slug: string) {
  return allTopics.find((entry) => entry.slug === slug);
}

export function getAdjacentTopics(slug: string) {
  const index = allTopics.findIndex((entry) => entry.slug === slug);
  return {
    previous: index > 0 ? allTopics[index - 1] : undefined,
    next: index >= 0 && index < allTopics.length - 1 ? allTopics[index + 1] : undefined,
  };
}

export const searchIndex = [
  ...allTopics.map((entry) => ({
    title: entry.title,
    description: entry.description,
    href: `/topics/${entry.slug}`,
    group: `Unit ${entry.unit.id}`,
  })),
  ...units.map((unit) => ({
    title: `Unit ${unit.id}: ${unit.title}`,
    description: unit.description,
    href: `/${unit.slug}`,
    group: "Syllabus",
  })),
  ...specialPages.map((page) => ({
    ...page,
    href: `/${page.slug}`,
    group: "Study tools",
  })),
];

export const portNumbers = [
  ["20 / 21", "FTP", "Data / control"],
  ["22", "SSH", "Secure remote access"],
  ["25", "SMTP", "Mail transfer"],
  ["53", "DNS", "Name resolution"],
  ["67 / 68", "DHCP", "Server / client"],
  ["80", "HTTP", "Web traffic"],
  ["110", "POP3", "Mail retrieval"],
  ["143", "IMAP", "Mail sync"],
  ["443", "HTTPS", "Secure web traffic"],
];

export const flashcards = [
  { front: "Which OSI layer routes packets?", back: "Layer 3 — the Network layer." },
  { front: "What does DNS use by default?", back: "Port 53, typically UDP; TCP is also used." },
  { front: "Switch vs. router?", back: "A switch forwards frames within a LAN; a router forwards packets between networks." },
  { front: "TCP handshake sequence", back: "SYN → SYN-ACK → ACK." },
  { front: "Distance-vector example", back: "RIP, which uses hop count as its metric." },
];
