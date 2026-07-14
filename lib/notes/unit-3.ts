import type { TopicNoteMap } from "./types";

export const unitThreeNotes: TopicNoteMap = {
  "transport-layer": {
    definition: "The Transport layer provides logical process-to-process communication between applications, adding port-based multiplexing and, depending on the protocol, reliability, ordering, flow control, and congestion control.",
    overview: [
      "IP delivers packets to a host interface, but several application processes can communicate at the same time. Transport headers identify source and destination ports so the operating system can deliver each payload to the correct socket.",
      "Transport services are implemented mainly at endpoints. TCP maintains connection state and repairs loss; UDP preserves datagram boundaries with minimal control. The network core generally forwards both as IP payloads without understanding application state.",
    ],
    concepts: [
      { title: "Process addressing", body: "A socket endpoint combines an IP address, transport protocol, and port number. A connection or flow is identified by endpoint tuples." },
      { title: "Segmentation and reassembly", body: "Large application data is divided into transport units that fit network constraints and reconstructed at the receiver." },
      { title: "Reliability", body: "Sequence numbers, acknowledgements, timers, and retransmissions recover from loss and reordering when the protocol provides them." },
      { title: "Control", body: "Flow control protects receiver buffers, while congestion control limits traffic according to network conditions." },
    ],
    working: ["An application writes data or a datagram through a socket.", "The transport protocol adds ports and protocol-specific control fields.", "Segments or datagrams are encapsulated in IP packets and forwarded independently.", "The receiver validates the transport header and selects a socket using address and port information.", "Reliable transports reorder, acknowledge, and deliver a clean byte stream; datagram transports deliver each accepted message directly."],
    diagram: ["Application processes", "Socket endpoints", "TCP / UDP", "IP network", "Demultiplexing", "Destination process"],
    diagramCaption: "Transport protocols connect application processes above host-to-host IP delivery.",
    example: { title: "Browser with several connections", body: "A laptop can browse multiple sites while receiving email. Each conversation uses a different socket tuple, allowing the operating system to demultiplex arriving TCP segments to the correct browser tab or mail process." },
    table: { headers: ["Service", "TCP", "UDP"], rows: [["Connection", "Connection-oriented", "Connectionless"], ["Data model", "Ordered byte stream", "Datagrams"], ["Reliability", "Acknowledgement and retransmission", "Not provided"], ["Congestion control", "Built in", "Application responsibility"]] },
    important: ["Transport communication is logical and end to end between processes.", "Ports are 16-bit values.", "The transport checksum includes a network-layer pseudo-header.", "Segmentation is not the same as IPv4 fragmentation.", "TCP preserves byte order but not application message boundaries.", "UDP preserves datagram boundaries but offers no delivery guarantee."],
    questions: [
      { question: "Why is the Transport layer needed above IP?", answer: "IP identifies hosts and provides best-effort packet delivery. Transport identifies application processes and can add connection state, ordering, reliability, flow control, and congestion response." },
      { question: "Where is transport state stored?", answer: "Primarily in endpoint operating systems and applications. Ordinary routers forward IP packets without maintaining TCP acknowledgement or byte-stream state." },
      { question: "How is data delivered to the correct application?", answer: "The operating system examines protocol, local IP address, local port, and for connected sockets the remote endpoint values, then matches the arriving unit to a socket." },
    ],
    summary: "The Transport layer extends IP from host delivery to process communication. TCP offers a reliable controlled byte stream, while UDP offers lightweight datagrams for applications that prefer lower overhead or their own delivery logic.",
  },

  udp: {
    definition: "User Datagram Protocol is a connectionless Transport-layer protocol that carries independent messages with source port, destination port, length, and checksum fields but no built-in reliability or congestion control.",
    overview: [
      "UDP adds process multiplexing and integrity checking around an application datagram. It performs no handshake, does not number messages, and does not retransmit. Loss, duplication, reordering, rate control, and security must be tolerated or handled elsewhere.",
      "Its small header and message-oriented behavior suit DNS, real-time media, telemetry, discovery, and modern user-space transports such as QUIC. Low overhead does not automatically mean low latency; application design and network conditions remain decisive.",
    ],
    concepts: [
      { title: "Datagram boundary", body: "One application send operation produces one UDP datagram, and one receive operation obtains one datagram rather than a continuous byte stream." },
      { title: "Eight-byte header", body: "Four 16-bit fields carry source port, destination port, total UDP length, and checksum." },
      { title: "No connection state", body: "The protocol does not establish a session before sending, though applications may maintain their own peer state." },
      { title: "Application responsibility", body: "When required, the application adds sequence numbers, acknowledgements, retransmission, pacing, or forward error correction." },
    ],
    working: ["The application supplies a complete message and destination socket address.", "UDP adds the port, length, and checksum fields.", "IP forwards the resulting datagram without prior transport setup.", "The receiver verifies length and checksum and matches the destination port.", "The datagram is delivered once to the application if it arrived and passed validation."],
    diagram: ["Application message", "8-byte UDP header", "IP packet", "Best-effort path", "Port lookup", "One received datagram"],
    diagramCaption: "UDP preserves application message boundaries and adds only minimal transport control.",
    example: { title: "DNS query", body: "A resolver sends a small query from an ephemeral source port to server port 53. If no answer arrives before its timer expires, the resolver may retransmit or try another server. That retry behavior belongs to DNS software, not UDP." },
    table: { headers: ["Field", "Bits", "Purpose"], rows: [["Source port", "16", "Reply endpoint; may be zero in limited IPv4 cases"], ["Destination port", "16", "Target process"], ["Length", "16", "Header plus data length"], ["Checksum", "16", "Pseudo-header and datagram integrity"]] },
    important: ["UDP is connectionless, not necessarily stateless at application level.", "A UDP checksum is mandatory in normal IPv6 operation.", "One lost IP packet loses the contained UDP datagram.", "Large UDP datagrams risk fragmentation and poor loss behavior.", "Applications using UDP still need congestion-responsive behavior.", "QUIC implements reliable encrypted streams above UDP."],
    questions: [
      { question: "Why is UDP used for real-time traffic?", answer: "It avoids transport-level head-of-line waiting and lets the application decide whether late data should be dropped, concealed, retransmitted selectively, or protected with redundancy." },
      { question: "Does UDP guarantee lower latency than TCP?", answer: "No. It removes connection and reliability mechanisms, but queueing, application design, packet size, retransmission policy, and path conditions determine actual latency." },
      { question: "How can an application make UDP reliable?", answer: "It can add message sequence numbers, acknowledgements, timers, retransmission, duplicate suppression, receive windows, and congestion control—effectively building the needed transport behavior in user space." },
    ],
    summary: "UDP is a minimal message transport with ports, length, and checksum. It is useful when applications value datagram boundaries and control over timing, but reliability and responsible congestion behavior remain application concerns.",
  },

  tcp: {
    definition: "Transmission Control Protocol provides a connection-oriented, reliable, ordered, full-duplex byte stream with flow control and congestion control between two application sockets.",
    overview: [
      "TCP treats application writes as bytes in a stream rather than preserved messages. Sequence numbers identify byte positions, acknowledgements indicate the next expected byte, and retransmission repairs detected loss. A checksum detects corruption.",
      "Connection setup synchronizes initial sequence numbers and options. The receive window limits data according to endpoint buffering, while the congestion window adapts to the path. The usable send amount is constrained by the smaller of these windows.",
    ],
    concepts: [
      { title: "Three-way handshake", body: "SYN, SYN-ACK, and ACK confirm bidirectional reachability, exchange initial sequence numbers, and negotiate options." },
      { title: "Sequence and acknowledgement", body: "Sequence numbers count bytes. A cumulative ACK value identifies the next byte expected in order." },
      { title: "Reliability", body: "Timers, duplicate acknowledgements, selective acknowledgements, and retransmission recover missing data while discarding duplicates." },
      { title: "Connection termination", body: "FIN closes one direction of the full-duplex stream; both directions close independently. RST aborts state immediately." },
    ],
    working: ["The active opener sends SYN with an initial sequence number and options.", "The listener returns SYN-ACK, and the opener completes the handshake with ACK.", "Application bytes are segmented, numbered, transmitted, buffered, and cumulatively acknowledged.", "Loss signals cause retransmission, while receive and congestion windows bound data in flight.", "FIN/ACK exchanges close each direction and TIME_WAIT protects the network from delayed duplicate segments."],
    diagram: ["SYN", "SYN + ACK", "ACK", "Numbered byte stream", "FIN exchanges", "TIME_WAIT"],
    diagramCaption: "TCP creates synchronized endpoint state, transfers an acknowledged byte stream, and closes both directions explicitly.",
    example: { title: "HTTPS connection", body: "A browser opens TCP to server port 443. After the handshake, TLS records and HTTP data become TCP bytes. If one segment is lost, later bytes may arrive but are not delivered in order until the missing range is recovered.", code: "Client → Server: SYN, seq=x\nServer → Client: SYN-ACK, seq=y, ack=x+1\nClient → Server: ACK, ack=y+1\nState: ESTABLISHED" },
    table: { headers: ["TCP field / flag", "Purpose"], rows: [["Sequence number", "First byte position in this segment"], ["Acknowledgement", "Next byte expected"], ["Window", "Advertised receive capacity"], ["SYN / FIN / RST", "Open, orderly close, abort"], ["Options", "MSS, scaling, timestamps, SACK"]] },
    important: ["TCP is a byte stream and does not preserve message boundaries.", "Sequence numbers refer to bytes; SYN and FIN each consume sequence space.", "MSS is transport payload size and differs from link MTU.", "Flow control and congestion control solve different problems.", "Head-of-line blocking delays later bytes behind a missing earlier range.", "TIME_WAIT normally belongs to the endpoint that performs the active close."],
    questions: [
      { question: "Why does TCP use a three-way handshake?", answer: "Both endpoints must confirm reachability and acknowledge each other's current initial sequence number. Two messages cannot fully confirm that the initiator received the responder's sequence information." },
      { question: "What is the difference between receive window and congestion window?", answer: "The receive window reflects destination buffer capacity. The congestion window is maintained by the sender according to network feedback. Sending is limited by the smaller value." },
      { question: "Why does TCP enter TIME_WAIT?", answer: "It allows delayed duplicates from the old connection to expire and permits retransmission of the final acknowledgement if the peer resends its FIN." },
    ],
    summary: "TCP builds a reliable full-duplex byte stream above best-effort IP. Handshake state, sequence numbers, acknowledgements, retransmission, receive windows, and congestion windows coordinate correct and responsible delivery.",
  },

  ports: {
    definition: "A port number is a 16-bit Transport-layer identifier used with an IP address and protocol to direct incoming TCP or UDP traffic to the correct application socket.",
    overview: [
      "Servers usually listen on known or configured ports, while clients choose temporary ephemeral source ports. The combination lets many simultaneous conversations share one host address without mixing data.",
      "IANA groups ports into well-known 0–1023, registered 1024–49151, and dynamic/private 49152–65535 ranges. Operating-system ephemeral ranges can vary, and applications may use non-default ports.",
    ],
    concepts: [
      { title: "Service port", body: "A listening server binds a local protocol and port, often a conventional value such as TCP 443 for HTTPS." },
      { title: "Ephemeral port", body: "A client temporarily selects a source port so replies and concurrent connections can be distinguished." },
      { title: "Socket tuple", body: "TCP connections are commonly identified by source IP, source port, destination IP, destination port, and protocol." },
      { title: "Port exposure", body: "A port is reachable only when a process listens, routing reaches the host, and security policy permits the traffic." },
    ],
    working: ["A server creates a socket, binds a local port, and listens or waits for datagrams.", "A client selects an ephemeral source port and sends to the server port.", "The network delivers the transport unit to the destination host.", "The operating system matches protocol and endpoint fields to a socket.", "Replies reverse source and destination endpoint roles while preserving the conversation tuple."],
    diagram: ["Client process", "Ephemeral port", "IP network", "Service port", "Socket lookup", "Server process"],
    diagramCaption: "Ports distinguish application processes while IP addresses identify the communicating hosts.",
    example: { title: "Two browser connections", body: "A client may connect from 10.0.0.5:52001 and 10.0.0.5:52002 to 203.0.113.8:443. The server destination is the same, but different client ports create distinct TCP connections." },
    table: { headers: ["Port", "Protocol", "Service"], rows: [["22", "TCP", "SSH"], ["53", "UDP/TCP", "DNS"], ["80", "TCP", "HTTP"], ["443", "TCP/UDP", "HTTPS and HTTP/3"], ["67/68", "UDP", "DHCP server/client"]] },
    important: ["TCP port 53 and UDP port 53 are separate transport endpoints.", "A port identifies a process endpoint, not a physical connector.", "A closed port means no matching service accepts that traffic or a policy rejects it.", "NAT may translate source ports to keep mappings unique.", "Privileged-port rules are operating-system policy, not a network protocol property.", "Port scanning infers exposed services but does not prove the actual application implementation."],
    questions: [
      { question: "Why are client source ports needed?", answer: "They distinguish replies for many simultaneous conversations and allow multiple local processes or connections to communicate with the same remote service endpoint." },
      { question: "Can TCP and UDP use the same numeric port?", answer: "Yes. Their namespaces are separate because the transport protocol is part of the endpoint identity. TCP 53 and UDP 53 can be bound by the same or different software." },
      { question: "Does an open port create a vulnerability?", answer: "It creates reachable attack surface because a service is accepting input. Risk depends on authentication, implementation quality, configuration, patching, exposure, and surrounding controls." },
    ],
    summary: "Ports extend host addressing to application processes. Known service ports and ephemeral client ports form socket tuples that let operating systems demultiplex many concurrent TCP and UDP conversations.",
  },

  sockets: {
    definition: "A socket is an operating-system communication endpoint that exposes transport services to applications through operations such as create, bind, listen, accept, connect, send, and receive.",
    overview: [
      "The socket API is an interface, not a network protocol. It lets applications request TCP byte streams, UDP datagrams, and other communication types while the kernel manages protocol headers, routing, buffering, and device interaction.",
      "A TCP server typically binds a listening socket and receives a new connected socket for each accepted client. A UDP server can receive datagrams from many peers through one bound socket because each message includes its source endpoint.",
    ],
    concepts: [
      { title: "Address family and type", body: "Applications select IPv4 or IPv6 and a stream or datagram semantic before using the socket." },
      { title: "Bind", body: "Bind assigns a local address and port. Servers usually bind explicitly; clients often let the operating system choose an ephemeral port." },
      { title: "Listen and accept", body: "A TCP listening socket queues connection establishment. Accept returns a distinct connected descriptor for one peer." },
      { title: "Blocking and asynchronous I/O", body: "Calls can wait for progress or integrate with event mechanisms so one process handles many sockets efficiently." },
    ],
    working: ["The application creates a socket with an address family, type, and protocol.", "A server binds and listens; a client resolves a name and calls connect.", "The kernel performs routing and any required TCP handshake.", "Send operations place data into kernel buffers; receive operations return available bytes or datagrams.", "Close releases the descriptor and triggers protocol-specific shutdown behavior."],
    diagram: ["Application", "Socket descriptor", "Kernel buffers", "TCP / UDP", "IP and interface", "Remote socket"],
    diagramCaption: "The socket API connects application I/O to the kernel's transport and network implementation.",
    example: { title: "TCP server lifecycle", body: "A server creates a stream socket, binds port 8080, listens, and calls accept. The listening socket remains available for new clients while the accepted socket carries one client's byte stream.", code: "server = socket(AF_INET6, SOCK_STREAM)\nbind(server, [::]:8080)\nlisten(server)\nclient = accept(server)\nrecv(client) / send(client)" },
    table: { headers: ["Call", "Typical role"], rows: [["socket", "Create endpoint"], ["bind", "Choose local address and port"], ["listen", "Enable TCP connection queue"], ["accept", "Create connected server socket"], ["connect", "Select peer and initiate communication"], ["send/recv", "Transfer data"]] },
    important: ["A file descriptor is a local process handle, not a network address.", "TCP accept returns a new socket; it does not replace the listening socket.", "Partial TCP sends and receives are normal because TCP is a byte stream.", "UDP receive returns one datagram at a time and may report truncation if the buffer is too small.", "Socket timeouts and nonblocking I/O prevent one slow peer from freezing an entire service.", "Closing a process descriptor and completing protocol shutdown are related but not identical events."],
    questions: [
      { question: "What is the difference between a listening and connected TCP socket?", answer: "The listening socket represents a local service endpoint and accepts new handshakes. A connected socket represents one specific local/remote endpoint pair and carries the application byte stream." },
      { question: "Why can recv return fewer bytes than requested?", answer: "TCP exposes available stream bytes rather than application records. Scheduling, segmentation, buffering, and network arrival determine how much is ready at one call." },
      { question: "Does connect always send a network packet?", answer: "For TCP it normally initiates the handshake. For UDP, connect can simply record a default peer and filter input without creating a transport handshake." },
    ],
    summary: "Sockets are the programming boundary between applications and network transports. Their lifecycle and I/O semantics reflect the selected stream or datagram service while the kernel handles protocol mechanics.",
  },

  multiplexing: {
    definition: "Transport multiplexing combines data from many application sockets onto network communication, while demultiplexing uses header fields to deliver each received unit to the correct socket.",
    overview: [
      "One host address can support thousands of simultaneous application conversations. Source and destination ports, addresses, and protocol values identify endpoints and flows so packets can share links without mixing application data.",
      "UDP demultiplexing commonly focuses on the local address and port, while a connected TCP socket is identified by both local and remote endpoint pairs. Servers can therefore accept many clients on one listening port.",
    ],
    concepts: [
      { title: "Upward multiplexing", body: "Several application processes use one transport or network path, distinguished by ports and flow fields." },
      { title: "Downward multiplexing", body: "One transport conversation may use several network paths or interfaces through routing and multipath mechanisms." },
      { title: "Connection identifier", body: "A TCP flow uses the protocol and four endpoint values; modern transports may add explicit connection IDs." },
      { title: "Demultiplexing table", body: "The kernel maintains socket bindings and connection state and selects the most specific matching endpoint." },
    ],
    working: ["Applications create sockets and obtain local endpoint identifiers.", "Transport headers label outgoing units with source and destination ports.", "IP carries interleaved packets from many flows.", "The destination kernel parses protocol and endpoint fields.", "A socket-table lookup queues data for the matching application and rejects or reports unmatched traffic."],
    diagram: ["Many applications", "Source ports", "Shared IP path", "Destination ports", "Socket table", "Correct processes"],
    diagramCaption: "Port and address fields allow many conversations to share the same hosts and links.",
    example: { title: "Web server listening on port 443", body: "The server has one listening endpoint, but accepted connections differ by client address and ephemeral port. Replies are demultiplexed through the full connection tuple." },
    table: { headers: ["Protocol", "Typical demultiplexing key"], rows: [["UDP", "Local address/port, optionally remote peer"], ["TCP listen", "Local address and port"], ["TCP connection", "Source/destination addresses and ports"], ["IP", "Destination address and next protocol"]] },
    important: ["Multiplexing is a general sharing concept used at several layers.", "A server port can support many TCP connections simultaneously.", "Ephemeral ports help make client tuples unique.", "NAT multiplexes private flows onto fewer public addresses using translated ports.", "Hash-based load balancing often uses the same flow tuple.", "A protocol number distinguishes TCP from UDP even when numeric ports match."],
    questions: [
      { question: "How can one server port handle many clients?", answer: "Each accepted TCP connection has a unique combination of client address, client port, server address, server port, and protocol even though the server port is shared." },
      { question: "What happens when no socket matches an incoming segment?", answer: "The operating system discards it and may send a protocol-specific response, such as TCP RST or ICMP Port Unreachable for UDP." },
      { question: "How does NAT use multiplexing?", answer: "It rewrites source addresses and often ports so many private flows map to unique public endpoint combinations on one or a few public addresses." },
    ],
    summary: "Transport multiplexing uses endpoint identifiers to share network resources among many processes. Demultiplexing reverses the operation through precise socket-table matching at the receiving host.",
  },

  "transport-flow-control": {
    definition: "TCP flow control uses the receiver-advertised window to limit unacknowledged bytes so sender activity does not overflow destination buffers.",
    overview: [
      "Every TCP acknowledgement includes a window derived from currently available receive-buffer space. The sender tracks the right edge of this window and must not send sequence numbers beyond it, apart from narrowly defined probing behavior.",
      "Window scaling negotiates a multiplier during the handshake so the 16-bit window field can represent enough bytes for high-bandwidth, long-delay paths. Application read behavior directly affects available buffer space and advertised capacity.",
    ],
    concepts: [
      { title: "Receive window", body: "The advertised window, rwnd, states how many additional bytes the receiver is prepared to accept beyond the acknowledged position." },
      { title: "Window scaling", body: "A negotiated shift factor expands the usable window beyond 65,535 bytes without changing the fixed header field." },
      { title: "Zero window", body: "A full receive buffer can advertise zero. The sender pauses and periodically probes so a lost window update does not deadlock the connection." },
      { title: "Silly window syndrome", body: "Tiny repeated window openings can waste capacity; sender and receiver algorithms avoid transmitting many very small segments." },
    ],
    working: ["The receiver buffers bytes that have arrived but are not yet consumed by the application.", "It acknowledges contiguous bytes and advertises remaining buffer capacity.", "The sender calculates the allowed sequence range from ACK plus rwnd.", "New data is sent only inside both receive and congestion limits.", "As the application reads, the receiver advertises a larger window and transmission continues."],
    diagram: ["Application reads", "Receive buffer", "ACK + rwnd", "Sender window", "Bytes in flight", "Window advance"],
    diagramCaption: "The advertised receive window follows buffer consumption and bounds sender sequence space.",
    example: { title: "Slow receiving application", body: "A receiver has a 64 KiB buffer, but its application stops reading. The buffer fills, rwnd shrinks to zero, and the sender pauses even if the network itself has abundant capacity." },
    table: { headers: ["Limit", "Protects", "Determined by"], rows: [["rwnd", "Receiver", "Available receive buffer"], ["cwnd", "Network", "Congestion-control algorithm"], ["Effective send window", "Both", "Minimum of rwnd and cwnd"]] },
    important: ["Flow control is per TCP connection.", "The receive window counts bytes, not segments.", "Window scaling must be negotiated during the handshake.", "A zero window does not close the connection.", "The sender remains constrained by congestion control even when rwnd is large.", "Application behavior can become the bottleneck by failing to drain receive buffers."],
    questions: [
      { question: "What happens when TCP advertises a zero window?", answer: "The sender stops ordinary data transmission and uses periodic window probes. This ensures communication can resume even if the receiver's later nonzero window update is lost." },
      { question: "Why is window scaling needed?", answer: "A 65,535-byte maximum is too small to fill high-bandwidth paths with long round-trip time. Scaling allows much larger receive windows while retaining the 16-bit header field." },
      { question: "Can a large receive window cause congestion?", answer: "It permits more data but does not authorize ignoring network conditions. The congestion window remains an independent, often smaller limit." },
    ],
    summary: "TCP flow control converts receiver buffer availability into an advertised byte window. Window scaling, zero-window handling, and application read behavior keep fast senders from overrunning slower endpoints.",
  },

  "congestion-control": {
    definition: "Congestion control adjusts the sender's offered load according to path capacity and congestion signals so queues, losses, and retransmissions do not destabilize the network.",
    overview: [
      "Congestion occurs when traffic arriving at a link exceeds the rate at which it can be transmitted. Queues grow, latency increases, and buffers eventually drop packets. Uncontrolled retransmission can then add load and create congestion collapse.",
      "TCP maintains a congestion window. Slow start rapidly probes available capacity, congestion avoidance grows more cautiously, and loss or explicit congestion notification causes reduction. Modern algorithms differ in how they estimate capacity and delay.",
    ],
    concepts: [
      { title: "Congestion window", body: "cwnd is a sender-side limit on data in flight based on inferred path conditions." },
      { title: "Slow start", body: "The window grows roughly exponentially per round trip by increasing for each acknowledgement until a threshold or congestion signal." },
      { title: "AIMD", body: "Classic congestion avoidance uses additive increase and multiplicative decrease to probe capacity and share a bottleneck." },
      { title: "Signals", body: "Timeout, duplicate acknowledgements, ECN marks, and delay trends can indicate congestion or loss." },
    ],
    working: ["A connection begins with a limited initial congestion window.", "Acknowledgements increase cwnd and allow more bytes in flight.", "Slow start transitions to congestion avoidance near a threshold or according to the algorithm.", "Loss or ECN signals reduce the sending window and trigger recovery behavior.", "The sender continues probing while pacing data under the current effective window."],
    diagram: ["Initial cwnd", "Slow start", "Congestion avoidance", "Loss / ECN", "Window reduction", "Recovery"],
    diagramCaption: "The sender probes available capacity and backs off when the path signals congestion.",
    example: { title: "Shared bottleneck", body: "Two TCP flows enter the same limited link. Their windows grow until the queue marks or drops packets. Each reduces its rate, then resumes cautious growth, allowing the bottleneck to remain productive rather than permanently overloaded." },
    table: { headers: ["Mechanism", "Window behavior", "Purpose"], rows: [["Slow start", "Rapid growth", "Discover usable capacity"], ["Congestion avoidance", "Cautious growth", "Probe near operating point"], ["Fast retransmit/recovery", "Repair inferred loss", "Avoid full timeout"], ["ECN", "Mark instead of drop", "Signal congestion earlier"]] },
    important: ["Congestion control is distinct from receiver flow control.", "Packet loss is not always congestion, especially on wireless links.", "Bufferbloat is excessive queueing delay caused by large unmanaged buffers.", "Fairness depends on RTT, algorithm, flow count, and bottleneck behavior.", "Pacing spaces packets and reduces bursts.", "UDP applications must implement congestion-responsive behavior when sending sustained traffic."],
    questions: [
      { question: "What is congestion collapse?", answer: "It is a state where offered traffic and retransmissions consume resources but useful delivered throughput falls sharply because the network repeatedly carries packets that are dropped or obsolete." },
      { question: "Why does TCP start below full link capacity?", answer: "The endpoint does not know the path bandwidth, competing traffic, or queue state. It must probe incrementally to avoid immediately overwhelming an unknown bottleneck." },
      { question: "How does ECN help?", answer: "Routers mark capable packets when queues indicate congestion. Endpoints echo the signal and reduce sending rate before buffer overflow requires packet loss." },
    ],
    summary: "Congestion control protects shared paths by limiting data in flight, probing capacity, and reducing load after loss, marking, or delay signals. It is essential for stable, fair Internet transport.",
  },

  qos: {
    definition: "Quality of Service is the measurement and differentiated treatment of traffic according to bandwidth, delay, jitter, loss, and availability requirements.",
    overview: [
      "QoS cannot create capacity; it decides how limited resources are shared during contention. Classification identifies traffic, marking carries a class indication, queueing schedules packets, shaping smooths rate, and policing enforces limits.",
      "Real-time voice tolerates some loss but is sensitive to delay and jitter. Bulk backup traffic tolerates delay but consumes large bandwidth. Proper QoS protects time-sensitive traffic without starving ordinary flows.",
    ],
    concepts: [
      { title: "Classification and marking", body: "Traffic is grouped by trusted fields or application policy and marked, for example with Differentiated Services Code Point values." },
      { title: "Queueing and scheduling", body: "Priority, weighted fair, and class-based schedulers decide the order and share in which packets leave a congested interface." },
      { title: "Shaping", body: "Shaping buffers traffic above a configured rate and releases it smoothly, reducing bursts at the cost of delay." },
      { title: "Policing", body: "Policing measures a rate and drops or remarks excess traffic rather than delaying it." },
    ],
    working: ["Traffic is classified at a trusted network edge.", "A marking records the desired per-hop treatment.", "Interfaces place packets into separate queues according to class and policy.", "Schedulers allocate transmission opportunities during contention.", "Shaping, policing, and active queue management keep each class within engineered limits."],
    diagram: ["Classify", "Mark", "Queue", "Schedule", "Shape / police", "Measure"],
    diagramCaption: "QoS applies a policy pipeline from classification to controlled transmission and measurement.",
    example: { title: "Voice and backup on one WAN link", body: "Voice packets enter a small priority queue with a strict bandwidth cap, business applications receive a guaranteed weighted share, and backup traffic uses remaining capacity. During congestion, voice delay stays low while backup completion slows." },
    table: { headers: ["Metric", "Meaning", "Sensitive application"], rows: [["Bandwidth", "Sustained data capacity", "Backup, video"], ["Latency", "End-to-end delay", "Voice, gaming"], ["Jitter", "Variation in packet delay", "Real-time playback"], ["Loss", "Packets not delivered", "All; tolerance varies"]] },
    important: ["QoS has effect mainly when an interface is congested.", "Classification must occur at a trusted boundary.", "A strict-priority queue needs a limit to prevent starvation.", "Jitter buffers trade additional playback delay for smoother delivery.", "End-to-end QoS requires consistent policy across administrative domains.", "Capacity planning remains necessary; queueing policy cannot repair chronic under-provisioning."],
    questions: [
      { question: "What is the difference between shaping and policing?", answer: "Shaping buffers excess traffic and sends it later at a controlled rate. Policing immediately drops or remarks traffic that exceeds the allowed profile." },
      { question: "Why is priority queueing dangerous without limits?", answer: "A sustained high-priority load can consume the entire link and starve other classes. Priority traffic is therefore classified carefully and rate-limited." },
      { question: "Can QoS guarantee Internet latency?", answer: "Not generally across arbitrary public paths. Guarantees require engineered capacity and policy across every relevant domain; local QoS controls only resources under that operator." },
    ],
    summary: "QoS measures application requirements and applies classification, marking, queueing, scheduling, shaping, and policing during contention. It protects important traffic but does not replace sufficient capacity or end-to-end engineering.",
  },
};
