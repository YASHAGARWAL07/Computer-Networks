import type { TopicNoteMap } from "./types";

export const unitOneNotes: TopicNoteMap = {
  introduction: {
    definition: "A computer network is a collection of autonomous computing devices connected through communication links so that data, services, and resources can be exchanged according to agreed protocols.",
    overview: [
      "A network is more than a physical connection between machines. Communication succeeds only when endpoints agree on representation, addressing, timing, reliability, and security. These responsibilities are divided among layers so that one mechanism can change without redesigning the entire system.",
      "Modern networks join end systems such as laptops, phones, servers, and sensors through switches, routers, wireless access points, and long-distance carrier links. The Internet is the largest example: independently managed networks cooperate through the IP protocol suite and common routing rules.",
    ],
    concepts: [
      { title: "End systems", body: "Hosts run applications and act as the source or destination of data. A host is identified at several levels, including hardware address, IP address, and application port." },
      { title: "Intermediate systems", body: "Switches forward frames inside a local network, while routers forward packets between IP networks. Firewalls, gateways, and load balancers may inspect or transform traffic." },
      { title: "Communication links", body: "Copper, optical fiber, and radio carry electromagnetic signals. Every link has limits involving bandwidth, propagation delay, noise, and error rate." },
      { title: "Protocols", body: "Protocols define message formats, field meanings, ordering, and actions. Ethernet, IP, TCP, DNS, and HTTP cooperate rather than solving the complete communication problem independently." },
    ],
    working: [
      "An application creates data and passes it to the transport layer with a destination process identifier.",
      "The transport and network layers add control information for reliability, multiplexing, and logical delivery.",
      "The local link layer wraps the packet in a frame addressed to the next device on the path.",
      "Signals cross one or more links; routers repeatedly remove the incoming frame and create a new frame for the next link.",
      "The destination removes headers in reverse order and delivers the original data to the correct application.",
    ],
    diagram: ["Application data", "Transport segment", "IP packet", "Link frame", "Signals", "Destination"],
    diagramCaption: "Encapsulation converts application data into a transmittable signal; decapsulation reverses the process at the destination.",
    example: {
      title: "Opening a web page",
      body: "A browser resolves the server name with DNS, establishes a transport connection, sends an HTTP request, and receives an HTTP response. The request may cross Wi-Fi, an ISP access network, several routers, and a data-center network, while the browser sees one end-to-end exchange.",
      code: "Browser → DNS → TCP/TLS → HTTP request\n        ↓\nWi-Fi → Router → ISP → Internet → Web server",
    },
    table: {
      headers: ["Term", "Meaning", "Example"],
      rows: [
        ["Node", "Any addressable or forwarding device", "Laptop, switch, router"],
        ["Link", "A channel connecting adjacent nodes", "Ethernet cable, Wi-Fi radio"],
        ["Protocol", "Rules for a communication function", "IP, TCP, HTTP"],
        ["Topology", "Physical or logical arrangement", "Star, mesh"],
      ],
    },
    important: [
      "Bandwidth is a capacity; throughput is the rate actually achieved.",
      "Latency contains processing, queueing, transmission, and propagation components.",
      "A packet-switched network shares link capacity among many conversations.",
      "Layering creates modularity but adds headers and processing overhead.",
      "Addresses identify interfaces or processes at different layers.",
      "The path taken by packets may change while an application session remains active.",
    ],
    questions: [
      { question: "What is the difference between a network and the Internet?", answer: "A network is any connected system of devices that communicates under common rules. The Internet is a global internetwork formed by many independently administered networks using the TCP/IP suite and interdomain routing." },
      { question: "Why are protocols required?", answer: "A signal alone has no shared meaning. Protocols specify syntax, semantics, ordering, error handling, and endpoint behavior so independently built devices can interpret the same exchange consistently." },
      { question: "What happens to a packet at a router?", answer: "The router receives a link-layer frame, validates and removes that frame, examines the destination IP address, selects a next hop using its forwarding table, updates required IP fields, and creates a new frame for the outgoing link." },
    ],
    summary: "Computer networking combines hosts, forwarding devices, communication media, and layered protocols. Application data is encapsulated, forwarded across multiple links, and decapsulated at the destination. The remaining units examine each responsibility in detail.",
  },

  goals: {
    definition: "The goals of networking describe why systems are connected and which properties a useful network must preserve: communication, resource sharing, reliability, performance, scalability, manageability, and security.",
    overview: [
      "Early networks primarily shared expensive hardware and centralized data. Current networks also support real-time collaboration, cloud computing, distributed storage, mobile access, streaming, automation, and large-scale service delivery.",
      "Network goals often conflict. Redundancy improves availability but increases cost and operational complexity. Encryption improves confidentiality but consumes processing time. Higher utilization reduces wasted capacity but can increase queueing delay during bursts.",
    ],
    concepts: [
      { title: "Resource sharing", body: "Users and applications share files, printers, databases, storage, processors, and Internet connectivity without being physically attached to each resource." },
      { title: "Reliability and availability", body: "Redundant links, replicated services, fault detection, and alternate routes keep communication available when individual components fail." },
      { title: "Performance", body: "Useful performance depends on throughput, latency, jitter, packet loss, and response time. The most important metric depends on the application." },
      { title: "Scalability and security", body: "A scalable design continues to operate as nodes and traffic grow. Security preserves confidentiality, integrity, authentication, authorization, and availability." },
    ],
    working: [
      "Requirements are collected from applications, users, traffic volumes, and failure expectations.",
      "The network is divided into failure domains and addressable segments.",
      "Capacity, routing, redundancy, and security controls are selected for normal and peak conditions.",
      "Monitoring measures service-level indicators such as loss, latency, utilization, and availability.",
      "The design is adjusted as traffic patterns, risks, and organizational needs change.",
    ],
    diagram: ["Requirements", "Architecture", "Capacity", "Security", "Monitoring", "Improvement"],
    diagramCaption: "Network objectives become measurable design decisions and are reviewed continuously through monitoring.",
    example: {
      title: "University campus network",
      body: "A campus network must provide shared Internet access, laboratory services, library systems, and administrative applications. Separate VLANs limit broadcast scope, redundant distribution switches improve availability, traffic policies prioritize academic services, and authentication prevents anonymous access.",
    },
    table: {
      headers: ["Goal", "Typical metric", "Design mechanism"],
      rows: [
        ["Availability", "Uptime percentage", "Redundant links and devices"],
        ["Performance", "Delay, loss, throughput", "Capacity planning and QoS"],
        ["Security", "Detected incidents", "Segmentation, filtering, encryption"],
        ["Scalability", "Growth supported", "Hierarchy and summarization"],
      ],
    },
    important: [
      "Reliability concerns correct operation; availability concerns whether the service is reachable.",
      "Goodput excludes headers, retransmissions, and unusable data from throughput.",
      "Interactive applications are usually more sensitive to delay and jitter than bulk transfers.",
      "No network is absolutely secure; controls reduce risk through layered defenses.",
      "Manageability is a design goal because faults and configuration drift are inevitable.",
      "Scalability usually depends on hierarchy, aggregation, automation, and controlled failure domains.",
    ],
    questions: [
      { question: "Why can maximum utilization be undesirable?", answer: "A fully utilized link has no capacity for bursts. Packets accumulate in queues, latency rises rapidly, buffers may overflow, and retransmissions can add even more traffic. Capacity targets therefore retain operational headroom." },
      { question: "How does redundancy improve reliability?", answer: "Redundancy provides an alternate component or path when the primary one fails. It helps only when failure detection and convergence are correct and when redundant components do not share the same hidden failure point." },
      { question: "Which network goal matters most for voice traffic?", answer: "Voice requires low one-way delay, low jitter, and controlled loss. Very high throughput is unnecessary because the codec rate is modest, but delayed packets may become useless for playback." },
    ],
    summary: "Networking goals translate application needs into measurable properties. A sound design balances sharing, availability, performance, scalability, management, cost, and security rather than maximizing a single metric.",
  },

  applications: {
    definition: "Network applications are distributed programs whose processes exchange messages through a network to provide services such as web access, communication, file transfer, streaming, remote execution, and cloud computing.",
    overview: [
      "An application protocol specifies the messages exchanged by application processes, their syntax and meaning, and the rules for sending or responding. The protocol operates above a transport service such as TCP or UDP.",
      "Applications differ in their requirements. File transfer values complete and accurate delivery. Voice and gaming value low delay. Video streaming combines sustained throughput with buffering. Financial systems require strong authentication, integrity, and auditability.",
    ],
    concepts: [
      { title: "Client-server", body: "A continuously available server listens at a known address, while clients initiate requests. Web, email, and database systems commonly follow this model." },
      { title: "Peer-to-peer", body: "Peers may act as both clients and servers. Work and data can be distributed without depending on one central service, although discovery and trust become harder." },
      { title: "Application protocol", body: "HTTP, DNS, SMTP, and SSH define application-level messages. They rely on lower layers for delivery but control application semantics." },
      { title: "Service requirements", body: "Applications choose transport and deployment strategies according to throughput, delay, reliability, security, and elasticity requirements." },
    ],
    working: [
      "An application process creates a socket through the operating system.",
      "The process identifies a remote host and service, normally with a domain name and port.",
      "DNS and the transport layer establish the addressing and communication state required by the application.",
      "Application messages are serialized, transmitted, parsed, and associated with user or system state.",
      "Timeouts, retries, caching, and replication handle partial failures at application level.",
    ],
    diagram: ["User action", "Application protocol", "Socket API", "Transport", "Network", "Remote process"],
    diagramCaption: "A network application communicates through sockets while its application protocol defines the meaning of exchanged data.",
    example: {
      title: "Video streaming",
      body: "A streaming client requests a manifest, estimates available bandwidth, selects a media segment quality, downloads several seconds of content, and maintains a playback buffer. Adaptive bitrate algorithms reduce quality when throughput falls so playback can continue without interruption.",
    },
    table: {
      headers: ["Application", "Primary requirement", "Common protocols"],
      rows: [
        ["Web browsing", "Moderate delay, correctness", "HTTP, HTTPS, DNS"],
        ["Voice call", "Low delay and jitter", "RTP, SIP, UDP"],
        ["Email", "Reliable store-and-forward", "SMTP, IMAP, POP3"],
        ["Remote login", "Security and interactivity", "SSH"],
      ],
    },
    important: [
      "An application architecture is different from the physical network architecture.",
      "A server process is identified by an IP address and a transport port.",
      "Application-layer retries can duplicate operations unless requests are designed to be idempotent.",
      "Caching reduces delay and network load but introduces freshness and consistency concerns.",
      "Distributed applications must expect delay, loss, duplication, and partial failure.",
      "Encryption is usually applied before application data leaves the endpoint.",
    ],
    questions: [
      { question: "Why do different applications choose different transport services?", answer: "Transport requirements differ. A file must arrive completely and in order, while a live voice packet that arrives late may be useless. Applications select reliability, connection setup, congestion behavior, and overhead accordingly." },
      { question: "What is an application-layer protocol?", answer: "It is an agreement between application processes describing message types, field formats, semantics, valid sequences, and actions. HTTP request methods and response status codes are application-protocol elements." },
      { question: "Why is caching useful?", answer: "A cache serves repeated content closer to the requester, reducing round-trip delay, server load, and upstream bandwidth. Cache-control rules and validation are required because stored content can become stale." },
    ],
    summary: "Network applications are distributed processes built above transport services. Their architecture and protocol design reflect reliability, delay, throughput, security, and scaling requirements.",
  },

  categories: {
    definition: "Network categories group networks by geographic scope, ownership, access technology, and purpose. PAN, LAN, CAN, MAN, WAN, and specialized networks describe progressively different operational environments.",
    overview: [
      "The categories are descriptive rather than strict standards. A modern enterprise can operate a wired LAN, a wireless LAN, a campus backbone, multiple data-center networks, and encrypted WAN connections as one managed system.",
      "Scope affects design. Short links can offer high bandwidth and low error rates under one administrator. Wide-area links cross carrier networks, introduce longer delays, and require routing, service agreements, and stronger operational coordination.",
    ],
    concepts: [
      { title: "PAN and LAN", body: "A personal area network connects devices around one person. A local area network covers a room, building, or site and is usually privately managed using Ethernet or Wi-Fi." },
      { title: "CAN and MAN", body: "A campus network joins multiple LANs across an organization. A metropolitan network spans a city and may be operated by a carrier, municipality, or large institution." },
      { title: "WAN", body: "A wide area network connects distant sites through leased lines, MPLS, carrier Ethernet, SD-WAN, satellite, or public Internet tunnels." },
      { title: "Specialized networks", body: "Storage area networks, data-center fabrics, industrial networks, and virtual private networks are categorized mainly by purpose and operational constraints." },
    ],
    working: [
      "Endpoints first connect to an access network such as Ethernet, Wi-Fi, or cellular radio.",
      "Local switches aggregate traffic within a building or site.",
      "Routers connect local address domains to a campus, metropolitan, or carrier network.",
      "WAN services carry traffic between distant organizational locations.",
      "Policies and routing make the combined system appear as one reachable enterprise network.",
    ],
    diagram: ["PAN", "LAN", "Campus", "Metro", "WAN", "Internet"],
    diagramCaption: "Network scope grows from personal device links to globally interconnected autonomous networks.",
    example: {
      title: "Multi-campus university",
      body: "Devices connect through Wi-Fi LANs. Building switches feed a campus fiber backbone. A carrier WAN connects remote campuses, while redundant Internet links provide public access. VPN gateways protect administrative traffic crossing shared infrastructure.",
    },
    table: {
      headers: ["Category", "Typical scope", "Common technology"],
      rows: [
        ["PAN", "A few metres", "Bluetooth, USB"],
        ["LAN", "Building or site", "Ethernet, Wi-Fi"],
        ["MAN", "City or metro region", "Metro Ethernet, fiber rings"],
        ["WAN", "Country or global", "Leased lines, MPLS, SD-WAN"],
      ],
    },
    important: [
      "Geographic scope alone does not determine ownership or protocol choice.",
      "LANs usually have lower latency and higher local bandwidth than WAN links.",
      "A WLAN is a LAN that uses radio as its access medium.",
      "A VPN is a logical private network carried over another network.",
      "Enterprise WAN design must account for carrier failure and asymmetric paths.",
      "The Internet is an internetwork, not simply a very large LAN.",
    ],
    questions: [
      { question: "How does a LAN differ from a WAN?", answer: "A LAN normally covers a limited site under one administration with Ethernet or Wi-Fi and low delay. A WAN interconnects distant sites through carrier or shared infrastructure and requires routed services, contracts, and broader failure planning." },
      { question: "Is Wi-Fi a network category?", answer: "Wi-Fi is an access technology. A Wi-Fi deployment is commonly called a WLAN because it provides local-area connectivity through radio rather than cable." },
      { question: "What is a campus area network?", answer: "A CAN joins the LANs of several nearby buildings through a privately managed backbone. It is larger than a building LAN but generally smaller and more centrally controlled than a metropolitan network." },
    ],
    summary: "Network categories provide vocabulary for scope and purpose. Real systems combine several categories, with routing and policy joining local access networks to campus, carrier, and Internet infrastructure.",
  },

  internet: {
    definition: "The Internet is a global packet-switched internetwork in which autonomous networks exchange IP traffic through common protocols, commercial relationships, and distributed routing systems.",
    overview: [
      "No single organization owns the Internet. Access providers, content networks, cloud platforms, universities, enterprises, and backbone carriers operate separate autonomous systems. Interconnection occurs through private links and Internet exchange points.",
      "IP provides a common packet format and addressing model. BGP distributes reachability between autonomous systems, while internal routing protocols determine paths inside each network. End-to-end applications rely on DNS, transport protocols, and application protocols above IP.",
    ],
    concepts: [
      { title: "Network of networks", body: "Each participating network controls its own equipment and policy but agrees to forward traffic and advertise reachable address prefixes." },
      { title: "Autonomous system", body: "An AS is a collection of IP networks under a common routing administration. It is identified by an autonomous system number for BGP." },
      { title: "Edge and core", body: "The edge contains hosts and access networks. The core contains high-capacity routers and links that move traffic between regions and providers." },
      { title: "Interconnection", body: "Peering exchanges traffic between networks, while transit provides reachability to the wider Internet for a fee." },
    ],
    working: [
      "A host receives local configuration and a default gateway from its access network.",
      "DNS translates a service name into one or more destination IP addresses.",
      "Local and provider routers forward packets toward the destination prefix.",
      "BGP-selected interdomain paths move traffic across autonomous-system boundaries.",
      "The destination network delivers the packet to the server, and response traffic follows its own selected path.",
    ],
    diagram: ["Host", "Access ISP", "Regional ISP", "IXP / transit", "Destination AS", "Server"],
    diagramCaption: "An Internet path crosses independently managed networks connected through peering or transit.",
    example: {
      title: "Accessing a cloud-hosted service",
      body: "A campus router sends traffic to its ISP. The ISP may hand the traffic to a cloud provider at a nearby exchange point. The return path can differ because each autonomous system selects routes according to its own policy and advertisements.",
    },
    table: {
      headers: ["Component", "Responsibility", "Representative protocol"],
      rows: [
        ["Access network", "Connect end hosts", "Ethernet, Wi-Fi, cellular"],
        ["Router", "Forward packets", "IP"],
        ["Autonomous system", "Administer routing policy", "BGP, OSPF, IS-IS"],
        ["Naming system", "Map names to records", "DNS"],
      ],
    },
    important: [
      "The Internet is decentralized but depends on coordinated standards and address allocation.",
      "Packet switching allows statistical sharing of link capacity.",
      "Interdomain routing is policy-driven, not based only on shortest physical distance.",
      "Forward and return traffic may use different paths.",
      "Internet exchange points reduce cost and latency by enabling direct interconnection.",
      "Best-effort IP does not guarantee delivery, order, bandwidth, or latency.",
    ],
    questions: [
      { question: "Who controls the Internet?", answer: "There is no single controller. Operators manage their own networks; standards bodies publish protocols; regional registries allocate number resources; and networks interconnect through agreements and distributed routing." },
      { question: "What is an autonomous system?", answer: "An AS is a group of IP prefixes and routers under one administrative routing policy. BGP advertisements identify the sequence of AS numbers used to reach a destination prefix." },
      { question: "Why can the return path differ from the forward path?", answer: "Routing decisions are made independently at every network. Policy, available advertisements, link state, and business relationships can select a different sequence of autonomous systems in each direction." },
    ],
    summary: "The Internet is a decentralized internetwork built from autonomous systems. IP creates a universal packet layer, BGP exchanges reachability, and peering and transit relationships determine how independently operated networks carry each other's traffic.",
  },

  isp: {
    definition: "An Internet Service Provider operates network infrastructure that gives customers IP connectivity and exchanges their traffic with other networks through access, aggregation, peering, and transit services.",
    overview: [
      "ISPs range from local access providers to global backbone carriers. Residential providers connect homes through fiber, cable, DSL, fixed wireless, or cellular systems. Enterprise providers also supply leased circuits, managed routing, security, and service guarantees.",
      "The old tier hierarchy is a useful simplification, but modern interconnection is highly meshed. Content delivery networks and cloud providers peer directly with access ISPs, place caches inside provider networks, and reduce dependence on distant transit paths.",
    ],
    concepts: [
      { title: "Access", body: "The last-mile network connects subscriber equipment to a provider point of presence. Access capacity is often shared among several customers." },
      { title: "Aggregation and backbone", body: "Provider routers combine access traffic and carry it across regional or national high-capacity links." },
      { title: "Peering", body: "Two networks exchange traffic for their own customers, commonly at an exchange point or private interconnect." },
      { title: "Transit", body: "A transit provider advertises routes to the wider Internet and carries traffic beyond directly connected networks." },
    ],
    working: [
      "Customer equipment establishes a physical or wireless access link.",
      "The ISP authenticates service and assigns addressing or delegates a prefix.",
      "An edge router applies subscriber, security, and traffic policies.",
      "Traffic crosses the provider backbone toward a peering or transit exit.",
      "BGP advertisements and commercial policy determine the external network selected for the destination.",
    ],
    diagram: ["Customer", "Access node", "ISP edge", "ISP backbone", "Peer / transit", "Internet service"],
    diagramCaption: "An ISP aggregates customer access links and exchanges traffic with peers and transit networks.",
    example: {
      title: "Fiber broadband connection",
      body: "An optical network terminal connects a home to a passive optical network. The provider terminates subscriber sessions, supplies an address and DNS configuration, applies service policy, and forwards traffic through its backbone to a peer or transit provider.",
    },
    table: {
      headers: ["Relationship", "Traffic exchanged", "Commercial idea"],
      rows: [
        ["Customer–provider", "Customer traffic to the Internet", "Customer buys transit or access"],
        ["Settlement-free peering", "Traffic between both customer networks", "No recurring traffic payment"],
        ["Paid peering", "Direct traffic exchange", "One side pays for interconnection"],
        ["Transit", "Reachability to many networks", "Provider sells global access"],
      ],
    },
    important: [
      "The last mile is the access segment between customer premises and provider infrastructure.",
      "Carrier-grade NAT allows many subscribers to share public IPv4 addresses but reduces end-to-end transparency.",
      "Peering does not automatically provide reachability through a peer to all other networks.",
      "Transit and peering decisions affect latency, cost, resilience, and route policy.",
      "Content caches inside an ISP can serve popular traffic without crossing external links.",
      "Service-level agreements define measurable commitments for enterprise connectivity.",
    ],
    questions: [
      { question: "What is the difference between peering and transit?", answer: "Peering normally exchanges traffic only between the participants and their customers. Transit sells broader Internet reachability and carries traffic to networks beyond the direct relationship." },
      { question: "Why do ISPs use aggregation?", answer: "Aggregation combines many lower-speed customer links onto fewer high-capacity backbone links, reduces equipment scale at the core, and creates places to apply routing and subscriber policies." },
      { question: "What is an ISP point of presence?", answer: "A PoP is a provider location containing access, edge, and backbone equipment. Customers or other networks connect there, and traffic enters or leaves the provider infrastructure." },
    ],
    summary: "ISPs connect customers to the Internet by operating access networks, aggregation systems, backbones, and interconnections. Peering, transit, addressing, and subscriber policy collectively determine how customer traffic reaches external services.",
  },

  architecture: {
    definition: "Network architecture describes how application roles, services, data, control, and communication responsibilities are organized across participating systems.",
    overview: [
      "Architecture is examined at multiple levels. Application architecture decides whether services are centralized, peer-based, or hybrid. Protocol architecture divides communication into layers. Infrastructure architecture arranges access, distribution, core, data-center, and wide-area systems.",
      "A good architecture limits failure impact, supports growth, and makes behavior understandable. Centralization simplifies policy and data consistency but creates capacity and availability dependencies. Distribution improves scale and resilience but increases coordination complexity.",
    ],
    concepts: [
      { title: "Client-server", body: "Servers provide named services and maintain shared state; clients initiate communication. Server farms and load balancers distribute demand." },
      { title: "Peer-to-peer", body: "Peers contribute resources and communicate directly. Discovery, churn, trust, and data placement become core design problems." },
      { title: "Hybrid", body: "A central service may authenticate users and locate peers while bulk data moves directly between endpoints." },
      { title: "Hierarchical infrastructure", body: "Access, distribution, and core layers aggregate traffic and policy, reducing the number of relationships each device must maintain." },
    ],
    working: [
      "Application requirements determine where state, computation, and control must reside.",
      "Roles and interfaces are defined for clients, services, peers, and infrastructure components.",
      "The communication pattern is mapped to transport, addressing, naming, and security needs.",
      "Replication, load distribution, and failover address scale and component failure.",
      "Observability verifies that the architecture meets latency, availability, and capacity targets.",
    ],
    diagram: ["Users", "Access tier", "Service tier", "Data tier", "Replication", "Monitoring"],
    diagramCaption: "A layered service architecture separates user access, processing, persistent data, and operational control.",
    example: {
      title: "Web application architecture",
      body: "Browsers connect to a load balancer, which distributes requests across stateless application servers. Shared data resides in a database and cache. Replicas improve availability, while monitoring and centralized identity services support the entire system.",
    },
    table: {
      headers: ["Model", "Strength", "Main challenge"],
      rows: [
        ["Client-server", "Central policy and shared state", "Server capacity and availability"],
        ["Peer-to-peer", "Distributed resources and scale", "Discovery, trust, consistency"],
        ["Hybrid", "Central coordination with direct transfer", "More components and failure modes"],
      ],
    },
    important: [
      "Architecture defines relationships and responsibilities, not only physical topology.",
      "Stateless service instances are easier to scale horizontally.",
      "A load balancer is useful only when backend state and health are handled correctly.",
      "Hierarchy reduces control-plane complexity and contains failures.",
      "Replication improves availability but creates consistency questions.",
      "A single logical service may be implemented by many physical systems.",
    ],
    questions: [
      { question: "How does client-server differ from peer-to-peer?", answer: "Client-server assigns persistent service roles to known servers and initiating roles to clients. In peer-to-peer systems, nodes can both request and provide resources and often communicate without a central data path." },
      { question: "Why are stateless servers easier to scale?", answer: "Any request can be sent to any healthy instance because session state is not tied to one process. Instances can be added, removed, or replaced without relocating local user state." },
      { question: "What is a three-tier architecture?", answer: "It separates presentation, application logic, and data storage. The separation allows each tier to scale, change, and be secured according to its own workload and responsibility." },
    ],
    summary: "Network architecture organizes roles and dependencies across applications and infrastructure. Client-server, peer-to-peer, hybrid, and hierarchical patterns trade central control against distribution, scale, resilience, and operational complexity.",
  },

  protocols: {
    definition: "A network protocol is a formal agreement that defines the syntax, semantics, timing, sequencing, and error behavior of messages exchanged between communicating entities.",
    overview: [
      "Protocols enable interoperability between independent implementations. A specification describes fields and state transitions precisely enough that equipment from different vendors can exchange meaningful messages.",
      "Most communication uses a protocol stack. An application protocol relies on a transport protocol, which relies on IP, which relies on a local link protocol. Each protocol provides a service to the layer above and uses a service from the layer below.",
    ],
    concepts: [
      { title: "Syntax", body: "Syntax defines message structure: field order, length, encoding, and valid values." },
      { title: "Semantics", body: "Semantics defines what each field means and which action the receiver performs." },
      { title: "Timing and sequencing", body: "Rules specify when messages may be sent, valid ordering, timeouts, and rate constraints." },
      { title: "State machine", body: "Many protocols move through states according to events. TCP connection setup and DHCP address allocation are stateful examples." },
    ],
    working: [
      "A sender enters a protocol state and creates a message permitted in that state.",
      "Fields are encoded in the specified byte order and format.",
      "A lower-layer service transports the message toward the peer entity.",
      "The receiver validates syntax, interprets semantics, and updates its state.",
      "Responses, acknowledgements, retransmissions, or errors follow the protocol rules.",
    ],
    diagram: ["Sender state", "Message format", "Lower-layer service", "Peer parser", "Receiver state", "Response"],
    diagramCaption: "Peer protocol entities exchange defined messages and change state according to shared rules.",
    example: {
      title: "HTTP request and response",
      body: "The client sends a request line, headers, and optional body. The server parses the method and target, processes the request, and returns a status line, headers, and body. Both sides interpret the same fields according to the HTTP specification.",
      code: "GET /notes HTTP/1.1\nHost: example.net\nAccept: text/html\n\nHTTP/1.1 200 OK\nContent-Type: text/html",
    },
    table: {
      headers: ["Protocol element", "Question answered", "Example"],
      rows: [
        ["Syntax", "How is it represented?", "16-bit port field"],
        ["Semantics", "What does it mean?", "SYN requests synchronization"],
        ["Timing", "When is it sent?", "Retransmission timeout"],
        ["State", "What is valid now?", "TCP ESTABLISHED"],
      ],
    },
    important: [
      "A protocol is not the same as the service it provides.",
      "Headers carry protocol control information; payload carries upper-layer data.",
      "Protocol versioning must preserve or explicitly negotiate compatibility.",
      "Network byte order is big-endian for many Internet protocol fields.",
      "Stateless protocols simplify servers but may move context into each request.",
      "Robust implementations reject malformed input without creating inconsistent state.",
    ],
    questions: [
      { question: "What are the basic elements of a protocol?", answer: "Syntax defines representation, semantics defines meaning and actions, and timing defines ordering, rate, and timeout behavior. Stateful protocols also define valid states and transitions." },
      { question: "How is a protocol different from an API?", answer: "A protocol governs communication between peer entities, often across a network. An API defines how software components on a system call a service. A socket API exposes transport protocols to applications." },
      { question: "Why are protocol state machines useful?", answer: "They make valid transitions explicit, reveal missing or unexpected messages, and allow implementations and tests to verify behavior under loss, duplication, delay, and reordering." },
    ],
    summary: "Protocols give network messages a shared structure and meaning. Syntax, semantics, timing, and state rules allow independent systems to cooperate through layered services.",
  },

  standards: {
    definition: "Network standards are published specifications that define interoperable protocols, interfaces, media, addressing, and operational practices for communication systems.",
    overview: [
      "Standards prevent networks from becoming collections of incompatible vendor-specific systems. Open documents allow multiple implementations to be tested against the same message formats and behavior.",
      "Different organizations work at different layers. The IETF publishes Internet standards as RFCs. IEEE 802 develops LAN and metropolitan standards such as Ethernet and Wi-Fi. ISO develops international standards, while ITU-T addresses global telecommunications recommendations.",
    ],
    concepts: [
      { title: "De facto and de jure", body: "A de facto standard becomes dominant through adoption; a de jure standard is formally approved by a recognized standards organization." },
      { title: "RFC process", body: "Internet-Drafts are discussed and revised before publication as RFCs. Not every RFC is an Internet Standard; RFCs also record experiments, information, and best practices." },
      { title: "Interoperability", body: "Conformance testing verifies required behavior, while interoperability testing confirms that independent products communicate correctly." },
      { title: "Layered scope", body: "Standards may define a complete protocol, an encoding, a physical connector, a management object, or only one extension to an existing protocol." },
    ],
    working: [
      "A technical problem and deployment requirements are documented.",
      "Engineers propose a specification and discuss trade-offs in an open or member process.",
      "Implementations and experiments reveal ambiguity and operational concerns.",
      "Consensus and formal review produce a stable published document.",
      "Errata, extensions, and successor standards evolve the technology while considering compatibility.",
    ],
    diagram: ["Requirement", "Draft", "Review", "Implementation", "Publication", "Revision"],
    diagramCaption: "Standards mature through proposal, technical review, implementation experience, and revision.",
    example: {
      title: "Ethernet interoperability",
      body: "IEEE 802.3 defines frame format and physical Ethernet variants. A switch and network interface from different vendors can communicate because speed negotiation, signaling, addressing, and frame interpretation follow the same published requirements.",
    },
    table: {
      headers: ["Organization", "Primary scope", "Example"],
      rows: [
        ["IETF", "Internet protocols and operations", "IP, TCP, DNS RFCs"],
        ["IEEE", "LAN/MAN and electrical standards", "802.3 Ethernet, 802.11 Wi-Fi"],
        ["ISO", "International cross-industry standards", "OSI reference model"],
        ["ITU-T", "Telecommunication recommendations", "Signaling and optical systems"],
      ],
    },
    important: [
      "RFC means Request for Comments, but published RFCs are archival documents.",
      "Not every RFC is standards-track.",
      "A standard may contain mandatory, recommended, optional, and prohibited behavior.",
      "Interoperability requires both correct specifications and correct implementations.",
      "Backward compatibility can slow protocol cleanup but protects deployed systems.",
      "Standards do not guarantee that every optional feature is supported by every product.",
    ],
    questions: [
      { question: "Why are standards essential in networking?", answer: "Communication requires both endpoints and intermediate devices to interpret signals and fields identically. Standards allow independent vendors and operators to build components that interoperate without private coordination." },
      { question: "Is every RFC an Internet standard?", answer: "No. RFCs include standards-track documents, best current practices, informational publications, experiments, and historical material. The document category and status must be checked." },
      { question: "What is the role of IEEE 802?", answer: "IEEE 802 develops standards for local and metropolitan networking, especially Ethernet, wireless LANs, bridging, and related link and physical-layer functions." },
    ],
    summary: "Standards turn protocol designs into interoperable public specifications. IETF, IEEE, ISO, ITU-T, and other organizations coordinate different parts of the networking ecosystem through review, implementation experience, and revision.",
  },

  "osi-model": {
    definition: "The Open Systems Interconnection model is a seven-layer reference framework that separates network communication into Physical, Data Link, Network, Transport, Session, Presentation, and Application responsibilities.",
    overview: [
      "The OSI model explains how data moves from an application on one system to an application on another. Each layer provides services to the layer above, communicates conceptually with its peer layer, and adds or interprets control information.",
      "The model is primarily analytical. The Internet protocol suite does not implement every OSI boundary as a separate protocol, but OSI terminology remains valuable for design, documentation, troubleshooting, and understanding where a device or failure operates.",
    ],
    concepts: [
      { title: "Layers 7–5", body: "Application provides network services to software; Presentation handles representation, compression, and encryption; Session manages dialogs, checkpoints, and logical sessions." },
      { title: "Layer 4", body: "Transport provides process-to-process delivery, segmentation, multiplexing, reliability, and flow or congestion control according to the chosen protocol." },
      { title: "Layer 3", body: "Network provides logical addressing and forwarding across multiple links. Routers select next hops using network-layer destinations." },
      { title: "Layers 2–1", body: "Data Link frames data for one local link and uses hardware addressing; Physical converts bits into electrical, optical, or radio signals." },
    ],
    working: [
      "The Application layer creates protocol data for a remote application.",
      "Presentation and Session functions prepare representation and communication context when required.",
      "Transport divides the data, identifies endpoint processes, and may add reliability state.",
      "Network adds logical source and destination addresses for end-to-end routing.",
      "Data Link creates a frame for the next local hop, and Physical transmits its bits as signals.",
      "The receiver decapsulates the data in reverse order and delivers it to the destination application.",
    ],
    diagram: ["7 Application", "6 Presentation", "5 Session", "4 Transport", "3 Network", "2 Data Link", "1 Physical"],
    diagramCaption: "The OSI stack separates user-facing services from end-to-end delivery, routing, local framing, and signal transmission.",
    example: {
      title: "HTTPS through the OSI model",
      body: "HTTP represents application communication. TLS performs encryption and representation-related functions. TCP provides reliable transport, IP routes packets, Ethernet or Wi-Fi delivers frames on each local link, and the physical medium carries the encoded bits.",
      code: "HTTP data                 Layer 7\nTLS record                Layers 6/5 conceptually\nTCP segment               Layer 4\nIP packet                 Layer 3\nEthernet or Wi-Fi frame   Layer 2\nElectrical/optical/radio  Layer 1",
    },
    table: {
      headers: ["Layer", "Primary responsibility", "Examples"],
      rows: [
        ["7 Application", "Network service semantics", "HTTP, DNS, SMTP"],
        ["6 Presentation", "Encoding, compression, encryption", "UTF-8, TLS concepts"],
        ["5 Session", "Dialog and session control", "Checkpoints, RPC concepts"],
        ["4 Transport", "End-to-end process delivery", "TCP, UDP"],
        ["3 Network", "Logical addressing and routing", "IP, ICMP"],
        ["2 Data Link", "Local framing and media access", "Ethernet, Wi-Fi"],
        ["1 Physical", "Signals and media", "Copper, fiber, radio"],
      ],
    },
    important: [
      "The OSI model is a reference model, not a deployed protocol suite.",
      "Encapsulation moves down the stack; decapsulation moves up the receiving stack.",
      "A router primarily makes Layer 3 decisions, while a bridge or switch primarily makes Layer 2 decisions.",
      "Transport-layer endpoints are processes; network-layer endpoints are host interfaces.",
      "Layer boundaries describe responsibility, not always separate software modules.",
      "Troubleshooting commonly begins at the lowest suspected failing layer and moves upward.",
    ],
    questions: [
      { question: "Why is the OSI model still used when TCP/IP powers the Internet?", answer: "OSI provides precise vocabulary and separates responsibilities into seven understandable layers. It helps map protocols, devices, and faults even when a real stack combines or omits some OSI functions." },
      { question: "What is encapsulation?", answer: "Encapsulation is the process by which each lower layer treats the upper-layer data as payload and adds its own header or trailer. The destination removes this control information in reverse order." },
      { question: "Which OSI layers are end-to-end?", answer: "Transport and the upper layers operate logically between endpoint systems. Data Link and Physical operate hop by hop. The Network layer provides end-to-end addressing but is processed by routers along the path." },
    ],
    summary: "The OSI model divides communication into seven responsibilities, from application semantics to physical signals. Its value lies in modular reasoning, protocol mapping, and fault isolation rather than literal implementation boundaries.",
  },

  "tcp-ip-model": {
    definition: "The TCP/IP model is the practical layered architecture of the Internet, commonly organized as Application, Transport, Internet, and Link layers.",
    overview: [
      "TCP/IP developed around working internetwork protocols rather than a purely conceptual reference model. IP creates a common packet service across different link technologies, while TCP and UDP expose transport services to applications.",
      "The four-layer model often combines OSI Application, Presentation, and Session responsibilities into one Application layer. The Link layer combines OSI Data Link and Physical functions. Some textbooks use a five-layer Internet model by separating Physical from Data Link.",
    ],
    concepts: [
      { title: "Application", body: "Applications and their protocols define service semantics, data representation, naming, and user-facing exchanges. Examples include HTTP, DNS, SMTP, and SSH." },
      { title: "Transport", body: "TCP and UDP provide process multiplexing. TCP adds reliable ordered byte streams; UDP provides lightweight message-oriented datagrams." },
      { title: "Internet", body: "IP supplies globally scoped logical addresses and best-effort packet delivery across interconnected networks. ICMP reports control and diagnostic information." },
      { title: "Link", body: "Ethernet, Wi-Fi, cellular, and other technologies deliver packets over one local hop and define framing, media access, and signals." },
    ],
    working: [
      "An application creates a message for a remote process.",
      "TCP or UDP adds port information and transport behavior.",
      "IP adds logical addresses and creates a packet that routers can forward.",
      "The selected link technology creates a frame for the next hop.",
      "Each router replaces the link frame while preserving the IP packet apart from fields that must change.",
      "The destination passes the payload upward through Internet and Transport processing to the application.",
    ],
    diagram: ["Application", "Transport", "Internet", "Link", "Physical path", "Remote stack"],
    diagramCaption: "The TCP/IP suite uses a common Internet layer to carry applications across many link technologies.",
    example: {
      title: "DNS query over UDP/IP/Ethernet",
      body: "A DNS resolver creates a query. UDP adds source and destination ports, IP adds host addresses, and Ethernet adds local hardware addresses. A router replaces the Ethernet header for the next link while continuing to forward the IP packet toward the resolver.",
    },
    table: {
      headers: ["TCP/IP layer", "OSI mapping", "Examples"],
      rows: [
        ["Application", "OSI 7, 6, 5", "HTTP, DNS, TLS, SMTP"],
        ["Transport", "OSI 4", "TCP, UDP"],
        ["Internet", "OSI 3", "IPv4, IPv6, ICMP"],
        ["Link", "OSI 2 and 1", "Ethernet, Wi-Fi, fiber"],
      ],
    },
    important: [
      "TCP/IP names a protocol suite as well as a layered model.",
      "IP is connectionless and best-effort even when TCP provides reliability above it.",
      "Applications normally access transport through the socket API.",
      "Link-layer addresses change at each routed hop; end-to-end IP addresses normally remain stable.",
      "The same IP packet format can cross heterogeneous physical networks.",
      "The Internet model is commonly shown with four or five layers depending on whether Physical is separated.",
    ],
    questions: [
      { question: "How does TCP/IP differ from OSI?", answer: "OSI is a seven-layer reference model. TCP/IP is the deployed Internet suite and groups upper-layer and lower-layer responsibilities more broadly. The models describe similar functions with different boundaries." },
      { question: "Why is IP called the narrow waist of the Internet?", answer: "Many applications and transport protocols can operate above IP, and many link technologies can carry IP below it. A single common network-layer packet service connects this diversity." },
      { question: "Does TCP/IP require TCP?", answer: "No. The suite includes TCP, UDP, ICMP, IP, and many application protocols. An application can use UDP or another supported transport while still using IP." },
    ],
    summary: "TCP/IP is the working architecture of the Internet. Application protocols use TCP or UDP, IP provides universal best-effort internetwork delivery, and link technologies carry packets across individual hops.",
  },

  "network-devices": {
    definition: "Network devices connect endpoints, regenerate signals, forward frames or packets, translate protocols, enforce policy, and provide access to shared communication media.",
    overview: [
      "Devices are best understood by the information they examine and the scope of their decisions. A repeater works with signals, a switch commonly uses link-layer addresses, and a router uses network-layer prefixes. Modern devices often combine several functions.",
      "A device does not permanently belong to only one OSI layer. A multilayer switch can route IP packets, a firewall can inspect transport and application fields, and a wireless access point bridges radio stations into a wired LAN.",
    ],
    concepts: [
      { title: "Repeater and hub", body: "A repeater regenerates a weakened signal. A hub repeats incoming bits to every other port, creating one shared collision domain." },
      { title: "Bridge and switch", body: "A switch learns source MAC addresses and forwards frames only toward the port associated with the destination, separating collision domains." },
      { title: "Router", body: "A router connects IP networks, selects next hops with a routing table, separates broadcast domains, and creates a new link frame for each forwarded packet." },
      { title: "Gateway and security devices", body: "Gateways translate between protocols or application formats. Firewalls, proxies, and load balancers enforce policy or distribute service traffic." },
    ],
    working: [
      "The device receives a signal or frame on an ingress interface.",
      "It validates the information required at its operating layer.",
      "A forwarding, translation, filtering, or replication decision is made.",
      "Headers or link encapsulation are updated when required.",
      "The result is transmitted on one or more egress interfaces.",
    ],
    diagram: ["Host", "Access point", "Switch", "Router", "Firewall", "Server network"],
    diagramCaption: "Different devices perform access, local forwarding, internetwork routing, and policy enforcement.",
    example: {
      title: "Laptop reaching an Internet server",
      body: "The access point bridges the laptop's Wi-Fi frame into Ethernet. A switch forwards the frame toward the default gateway. The router forwards the IP packet to the ISP, while a firewall may permit the outbound connection and track its state.",
    },
    table: {
      headers: ["Device", "Primary information", "Main effect"],
      rows: [
        ["Hub", "Bits", "Repeats to all ports"],
        ["Switch", "MAC address", "Forwards within a LAN"],
        ["Router", "IP prefix", "Forwards between networks"],
        ["Firewall", "Policy and connection fields", "Permits or blocks traffic"],
        ["Gateway", "Protocol semantics", "Translates between systems"],
      ],
    },
    important: [
      "Every switch port is a separate collision domain in normal full-duplex Ethernet.",
      "Routers separate Layer 2 broadcast domains.",
      "A switch learns from source MAC addresses, not destination addresses.",
      "A default gateway is a router used for destinations outside the local subnet.",
      "An access point is primarily a Layer 2 bridge between wireless and wired media.",
      "A firewall policy is effective only when traffic is forced through the enforcement point.",
    ],
    questions: [
      { question: "What is the difference between a switch and a router?", answer: "A switch normally forwards link-layer frames within one LAN using MAC addresses. A router connects separate IP networks and forwards packets using destination prefixes and a routing table." },
      { question: "Why are hubs rarely used now?", answer: "A hub repeats every bit to all ports, shares bandwidth, creates collisions in half-duplex operation, and offers no traffic isolation. Switches provide dedicated full-duplex links and selective forwarding." },
      { question: "What does a gateway do?", answer: "Gateway is a broad term for a device or service that connects dissimilar systems. It may translate protocols, message formats, addressing models, or application behavior rather than merely forward unchanged packets." },
    ],
    summary: "Network devices differ by the data they inspect and the decisions they make. Hubs repeat signals, switches forward local frames, routers connect IP networks, and gateways or security devices transform or control traffic.",
  },

  "physical-layer": {
    definition: "The Physical layer transmits an unstructured stream of bits across a medium by defining signals, timing, data rates, connectors, frequencies, modulation, and electrical or optical characteristics.",
    overview: [
      "The Physical layer turns binary values into physical phenomena such as voltage changes, light pulses, or radio waves. The receiver measures the signal and reconstructs a bit stream for the Data Link layer.",
      "Physical performance depends on bandwidth, signal power, attenuation, noise, interference, and distance. Encoding and modulation are selected so the receiver can recover data and timing under expected channel conditions.",
    ],
    concepts: [
      { title: "Signal and spectrum", body: "A signal varies over time and occupies a range of frequencies. Channel bandwidth constrains how rapidly distinguishable changes can be transmitted." },
      { title: "Bit rate and baud rate", body: "Bit rate counts data bits per second. Baud rate counts symbols per second; one symbol may encode more than one bit." },
      { title: "Impairments", body: "Attenuation reduces strength, distortion changes waveform shape, and noise adds unwanted energy that can cause symbol errors." },
      { title: "Transmission mode", body: "Simplex is one-way, half-duplex alternates direction, and full-duplex supports simultaneous bidirectional transmission." },
    ],
    working: [
      "The transmitter groups or encodes bits into symbols.",
      "A line code or carrier modulation maps each symbol to a physical waveform.",
      "The medium attenuates and distorts the waveform while noise and interference are added.",
      "The receiver samples the signal and estimates transmitted symbols.",
      "Clock recovery and decoding reconstruct the bit stream for the Data Link layer.",
    ],
    diagram: ["Bits", "Encoder", "Transmitter", "Physical medium", "Receiver", "Recovered bits"],
    diagramCaption: "The Physical layer maps bits to signals and reconstructs them after channel impairment.",
    example: {
      title: "1000BASE-T Ethernet",
      body: "Gigabit Ethernet over twisted pair uses all four cable pairs and sophisticated signaling to carry data. The transceivers perform coding, echo cancellation, equalization, and error-related processing while the upper layers see an Ethernet bit service.",
    },
    table: {
      headers: ["Quantity", "Meaning", "Unit"],
      rows: [
        ["Bandwidth", "Usable frequency range or capacity context", "Hz or bit/s"],
        ["Bit rate", "Data bits transmitted each second", "bit/s"],
        ["Symbol rate", "Signal symbols transmitted each second", "baud"],
        ["Propagation delay", "Time for energy to cross the medium", "seconds"],
      ],
    },
    important: [
      "The Physical layer does not understand frames or IP addresses.",
      "Transmission delay depends on frame size and link rate; propagation delay depends on distance and propagation speed.",
      "Higher-order modulation carries more bits per symbol but requires better signal quality.",
      "Repeaters restore or regenerate signals but do not route traffic.",
      "Full-duplex links do not use collisions as a media-access mechanism.",
      "Shannon and Nyquist results describe fundamental capacity limits under idealized assumptions.",
    ],
    questions: [
      { question: "How does bit rate differ from baud rate?", answer: "Bit rate measures data bits per second, while baud rate measures symbols per second. If each symbol represents four bits, a 1 Mbaud signal can carry 4 Mbit/s before coding overhead." },
      { question: "What causes physical-layer errors?", answer: "Attenuation, thermal noise, crosstalk, electromagnetic interference, multipath, distortion, clock error, and insufficient signal-to-noise ratio can make the receiver choose the wrong symbol." },
      { question: "What is propagation delay?", answer: "It is the time required for a signal to travel through the medium, approximately distance divided by propagation speed. It is independent of packet size." },
    ],
    summary: "The Physical layer defines how bits become signals on copper, fiber, or radio. Encoding, modulation, synchronization, media properties, and channel impairments determine achievable rate, distance, and error performance.",
  },

  topology: {
    definition: "Network topology is the physical or logical arrangement of nodes and communication links, including how devices are connected and how traffic can flow between them.",
    overview: [
      "Physical topology describes cables, radio cells, and device ports. Logical topology describes forwarding relationships and traffic paths. The two may differ: switched Ethernet is physically star-shaped, while virtual networks can create logical segments across the same fabric.",
      "Topology influences cost, redundancy, fault isolation, scalability, and performance. No arrangement is universally best; a design is selected according to traffic, distance, failure requirements, and operational constraints.",
    ],
    concepts: [
      { title: "Bus and ring", body: "A bus shares one backbone medium. A ring connects each node to two neighbours so traffic follows the ring path. Both can be sensitive to shared-path failure without protection mechanisms." },
      { title: "Star", body: "Every endpoint connects to a central switch or access point. Endpoint-link faults are isolated, but the central device becomes a critical dependency." },
      { title: "Mesh", body: "Nodes have multiple interconnections. Full mesh maximizes direct paths but link count grows rapidly; partial mesh adds redundancy only where justified." },
      { title: "Tree and hybrid", body: "Hierarchical trees aggregate many edge nodes. Real networks combine star access, redundant distribution, rings, and meshes into hybrid designs." },
    ],
    working: [
      "Nodes and required communication pairs are identified.",
      "Traffic volume and failure tolerance determine where direct or redundant links are useful.",
      "Access nodes connect through star segments to aggregation devices.",
      "Routing or switching protocols select loop-free active paths across redundant links.",
      "Monitoring detects failed links and convergence moves traffic to an alternate path when available.",
    ],
    diagram: ["Bus", "Ring", "Star", "Tree", "Partial mesh", "Hybrid"],
    diagramCaption: "Common topologies trade link count and centralization against path diversity and fault tolerance.",
    example: {
      title: "Campus topology",
      body: "User devices form stars around access switches. Access switches connect to two distribution switches for resilience. Distribution blocks connect through a high-capacity core. The result is a hierarchical hybrid topology rather than one simple textbook shape.",
    },
    table: {
      headers: ["Topology", "Advantage", "Limitation"],
      rows: [
        ["Bus", "Low cable requirement", "Shared medium and backbone failure"],
        ["Star", "Simple management and fault isolation", "Central dependency"],
        ["Ring", "Predictable path", "Failure handling required"],
        ["Mesh", "Multiple paths", "Cost and control complexity"],
      ],
    },
    important: [
      "Physical and logical topology must be documented separately.",
      "A full mesh of n nodes requires n(n−1)/2 links.",
      "Redundant Layer 2 links require loop-prevention or multipath technology.",
      "Hierarchy reduces the number of adjacencies and limits failure scope.",
      "Wireless clients share a logical medium even though they associate with a central access point.",
      "Topology diagrams should show link capacity and failure domains, not only device icons.",
    ],
    questions: [
      { question: "Why is star topology common in LANs?", answer: "Dedicated endpoint links are easy to install and troubleshoot, and a single cable failure affects one endpoint. Central switches provide selective forwarding and can be made redundant at higher layers." },
      { question: "What is the difference between full and partial mesh?", answer: "In a full mesh every node has a direct link to every other node. A partial mesh provides selected redundant links, reducing cost and control complexity while preserving important alternate paths." },
      { question: "Can physical and logical topology differ?", answer: "Yes. Devices may be physically connected in a star around switches while VLANs and routing create several logical networks and traffic paths across the same cabling." },
    ],
    summary: "Topology captures how network elements connect and how traffic flows. Star and hierarchical designs dominate access networks, while partial meshes and redundant links add resilience where the cost is justified.",
  },

  "transmission-media": {
    definition: "Transmission media are the guided or unguided physical channels through which electrical, optical, or radio signals carry network data.",
    overview: [
      "Guided media confine energy to a cable, including twisted pair, coaxial cable, and optical fiber. Unguided media propagate electromagnetic energy through free space, including Wi-Fi, microwave, cellular, satellite, infrared, and other radio systems.",
      "Media selection depends on required rate, distance, mobility, electromagnetic environment, installation cost, security, and maintenance. The link transceiver and signaling standard are as important as the raw medium.",
    ],
    concepts: [
      { title: "Twisted pair", body: "Balanced copper pairs use twisting to reduce electromagnetic interference and crosstalk. Ethernet commonly uses unshielded or shielded category cable for building access." },
      { title: "Coaxial cable", body: "A central conductor and surrounding shield provide controlled impedance and noise resistance. Coax remains common in cable access and radio-frequency systems." },
      { title: "Optical fiber", body: "Light travels through a glass core. Multimode fiber serves shorter links; single-mode fiber supports high capacity over long distances with low attenuation." },
      { title: "Wireless", body: "Radio enables mobility and rapid deployment but uses shared spectrum and is affected by interference, obstacles, fading, regulation, and security exposure." },
    ],
    working: [
      "A transceiver converts coded digital symbols into an electrical, optical, or radio waveform.",
      "The medium guides or radiates energy toward the receiver.",
      "Attenuation, dispersion, reflection, noise, and interference alter the waveform.",
      "Repeaters, amplifiers, equalizers, or optical components compensate for distance-related impairment.",
      "The receiving transceiver detects symbols and reconstructs the bit stream.",
    ],
    diagram: ["Transmitter", "Connector / antenna", "Medium", "Impairments", "Receiver", "Bit stream"],
    diagramCaption: "Transceivers adapt digital symbols to the selected medium and recover them after physical impairment.",
    example: {
      title: "Building and campus cabling",
      body: "Category 6 copper connects desks to access switches because runs are short and inexpensive. Fiber uplinks connect floors and buildings because fiber supports longer distance, higher capacity, and electrical isolation. Wi-Fi overlays the wired network for mobile access.",
    },
    table: {
      headers: ["Medium", "Strength", "Typical concern"],
      rows: [
        ["Twisted pair", "Low cost and easy termination", "Distance and interference"],
        ["Coaxial", "Shielding and RF performance", "Bulk and shared access"],
        ["Fiber", "High rate, long distance, EMI immunity", "Optics and installation skill"],
        ["Radio", "Mobility and flexible deployment", "Interference and shared spectrum"],
      ],
    },
    important: [
      "Fiber is immune to electromagnetic interference because it carries light rather than electrical current.",
      "Single-mode fiber has a smaller core and supports longer links than multimode fiber.",
      "Copper Ethernet channel length is limited by the selected standard and cable category.",
      "Wireless capacity is shared and varies with channel conditions and competing transmitters.",
      "Attenuation is commonly expressed in decibels.",
      "Media redundancy should use physically diverse paths to avoid one cable cut removing both links.",
    ],
    questions: [
      { question: "Why is fiber preferred for backbones?", answer: "Fiber supports high capacity over longer distances, has low attenuation, is immune to electromagnetic interference, and provides electrical isolation between buildings and equipment." },
      { question: "What is the difference between guided and unguided media?", answer: "Guided media confine signals to a physical path such as copper or fiber. Unguided media radiate electromagnetic energy through free space and use antennas for transmission and reception." },
      { question: "Why does wireless throughput vary?", answer: "Signal strength, interference, channel width, modulation, distance, obstacles, retransmissions, and contention with other stations change continuously, so the usable rate is not fixed." },
    ],
    summary: "Copper, fiber, and wireless media offer different capacity, distance, mobility, interference, and cost properties. Network design combines them according to access, backbone, and environmental requirements.",
  },

  encoding: {
    definition: "Encoding maps data bits to signal symbols or code groups that can be transmitted, synchronized, detected, and sometimes checked for errors over a physical channel.",
    overview: [
      "A receiver must distinguish symbols and recover their timing without access to the sender's internal clock. Line coding therefore considers transitions, DC balance, bandwidth, baseline wander, and error visibility rather than representing 0 and 1 with arbitrary voltages.",
      "Block coding can add controlled redundancy before line coding. Scrambling replaces problematic long patterns without increasing the number of transmitted bits as much as a fixed block code. Modulation maps symbols onto amplitude, frequency, phase, or combinations of a carrier.",
    ],
    concepts: [
      { title: "Line coding", body: "NRZ, Manchester, differential Manchester, and multilevel schemes map bits directly to baseband signal levels or transitions." },
      { title: "Block coding", body: "A group of m data bits is mapped to an n-bit codeword. Extra combinations provide transition density and may reveal invalid patterns." },
      { title: "Scrambling", body: "Long runs that would harm synchronization are replaced with patterns containing intentional violations understood by the receiver." },
      { title: "Digital modulation", body: "ASK, FSK, PSK, and QAM vary a carrier property. Higher-order constellations encode more bits per symbol but need higher signal quality." },
    ],
    working: [
      "Source bits are grouped according to the coding scheme.",
      "Optional block coding adds redundancy or constrains valid patterns.",
      "A line encoder or modulator maps the group to a signal symbol.",
      "The receiver recovers clock timing and decides which symbol was received.",
      "Decoding removes code overhead and reconstructs the original bits or reports an invalid pattern.",
    ],
    diagram: ["Data bits", "Block code", "Line code / modulation", "Channel", "Symbol detector", "Decoded bits"],
    diagramCaption: "Encoding prepares bits for synchronization and reliable symbol detection on a particular channel.",
    example: {
      title: "Manchester encoding",
      body: "Each bit period contains a transition in the middle, so the receiver can recover timing even during repeated data values. The guaranteed transition improves synchronization but requires more signal bandwidth than simple NRZ encoding.",
      code: "Data:        1      0      1      1\nManchester: low→high | high→low | low→high | low→high",
    },
    table: {
      headers: ["Technique", "Main idea", "Trade-off"],
      rows: [
        ["NRZ", "Signal level represents bit", "Efficient but weak clock content"],
        ["Manchester", "Mid-bit transition", "Self-clocking, higher bandwidth"],
        ["Block coding", "m data bits become n code bits", "Controlled redundancy"],
        ["QAM", "Amplitude and phase constellation", "High rate, noise sensitivity"],
      ],
    },
    important: [
      "Encoding is not the same as encryption; encoding changes representation, not secrecy.",
      "A self-clocking code provides sufficient transitions for timing recovery.",
      "DC-balanced codes reduce low-frequency energy and baseline drift.",
      "Symbol rate and bit rate differ when one symbol represents multiple bits.",
      "Higher-order QAM increases spectral efficiency but reduces noise margin.",
      "Coding overhead can improve synchronization and error detection at the cost of raw data rate.",
    ],
    questions: [
      { question: "Why is line encoding required?", answer: "A physical channel carries waveforms, not abstract bits. Line encoding produces detectable signal patterns, supports clock recovery, controls spectrum, and avoids long patterns that the receiver cannot distinguish reliably." },
      { question: "Why does Manchester require more bandwidth?", answer: "It guarantees a transition inside every bit interval. The signal can therefore change at up to twice the basic bit frequency, increasing the occupied bandwidth compared with NRZ." },
      { question: "How does QAM increase bit rate?", answer: "QAM uses several amplitude and phase combinations. If the constellation has 16 points, each symbol identifies four bits. Closely spaced points require a better signal-to-noise ratio." },
    ],
    summary: "Encoding transforms bits into channel-suitable symbols. Line coding, block coding, scrambling, and modulation balance synchronization, bandwidth, redundancy, DC content, and noise tolerance.",
  },
};
