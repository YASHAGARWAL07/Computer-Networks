import type { TopicNoteMap } from "./types";

export const unitFourNotes: TopicNoteMap = {
  dns: {
    definition: "The Domain Name System is a distributed hierarchical database that maps domain names to typed records used for addressing, aliases, mail routing, service discovery, delegation, and policy.",
    overview: [
      "DNS separates stable human-readable names from changing network addresses. The namespace is divided into zones. Root servers delegate top-level domains, TLD servers delegate registered domains, and authoritative servers publish final records for their zones.",
      "Stub resolvers on hosts send queries to recursive resolvers. A recursive resolver follows referrals and caches answers according to TTL. Most queries use UDP port 53; TCP is used for larger responses, retries after truncation, zone transfers, and other situations.",
    ],
    concepts: [
      { title: "Hierarchy and delegation", body: "Each label forms part of a tree. Parent zones delegate child authority through NS records and required glue addresses." },
      { title: "Record types", body: "A and AAAA map addresses, CNAME creates aliases, MX selects mail exchangers, NS delegates authority, TXT carries text policies, and SOA describes zone control data." },
      { title: "Recursive and iterative queries", body: "A client asks a recursive resolver for a final answer. That resolver commonly performs iterative queries in which each server returns an answer or referral." },
      { title: "Caching and DNSSEC", body: "TTL controls cache lifetime. DNSSEC signatures authenticate record origin and integrity but do not encrypt ordinary DNS content." },
    ],
    working: ["The application asks the operating-system stub resolver for a name.", "Local caches and static host entries are checked.", "A recursive resolver receives the query and checks its cache.", "On a miss, it follows root, TLD, and authoritative referrals.", "The final record and its TTL are cached and returned; the application uses the result to contact the service."],
    diagram: ["Stub resolver", "Recursive resolver", "Root", "TLD", "Authoritative server", "Cached answer"],
    diagramCaption: "Recursive resolution follows DNS delegations and caches the authoritative answer.",
    example: { title: "Resolving notes.example.edu", body: "The resolver asks a root server for .edu, the .edu server for example.edu, and the authoritative example.edu server for notes. An AAAA or A record is returned and cached for its TTL.", code: "dig notes.example.edu A\n;; QUESTION: notes.example.edu. IN A\n;; ANSWER:   notes.example.edu. 300 IN A 192.0.2.42" },
    table: { headers: ["Record", "Purpose", "Example value"], rows: [["A", "IPv4 address", "192.0.2.42"], ["AAAA", "IPv6 address", "2001:db8::42"], ["CNAME", "Canonical alias", "web.example.edu."], ["MX", "Mail exchanger and priority", "10 mail.example.edu."], ["NS", "Authoritative server", "ns1.example.edu."]] },
    important: ["DNS is a database of typed records, not only name-to-address mappings.", "A resolver can cache negative answers as well as successful responses.", "CNAME owners normally cannot contain other ordinary record types.", "TTL is set by authoritative data and controls resolver cache duration.", "DNSSEC authenticates data but does not provide confidentiality.", "Split-horizon DNS can return different answers to internal and external clients."],
    questions: [
      { question: "What is the difference between recursive and authoritative DNS servers?", answer: "A recursive resolver obtains answers on behalf of clients and caches them. An authoritative server publishes records for zones it is responsible for and normally does not chase other delegations for the client." },
      { question: "Why does DNS use both UDP and TCP?", answer: "UDP handles common small queries with low overhead. TCP supports responses that do not fit, retry after truncation, reliable zone transfer, and other operations needing a stream." },
      { question: "What problem does DNSSEC solve?", answer: "It lets validating resolvers verify that DNS data came from the expected signed zone and was not modified in transit. It does not hide query names or record values." },
    ],
    summary: "DNS is a delegated, cached naming database. Recursive resolvers traverse the hierarchy, authoritative servers publish zone data, and record types connect names to addresses, mail, services, and policy.",
  },

  www: {
    definition: "The World Wide Web is a distributed hypermedia system in which resources identified by URLs are retrieved through web protocols and interpreted by user agents such as browsers.",
    overview: [
      "The Web operates above the Internet. DNS locates servers, transport carries communication, HTTP defines requests and responses, HTML describes document structure, CSS controls presentation, and JavaScript implements client-side behavior.",
      "Hyperlinks form a graph of resources rather than a centralized database. Modern web applications also call APIs, maintain authenticated state, stream updates, cache assets, and execute substantial code in browser security sandboxes.",
    ],
    concepts: [
      { title: "URL", body: "A Uniform Resource Locator identifies a scheme, authority, path, query, and optional fragment. The scheme determines how the resource is accessed." },
      { title: "Browser", body: "The user agent resolves names, establishes secure connections, sends HTTP requests, parses content, applies styles, executes scripts, and enforces origin security." },
      { title: "Web server", body: "A server maps request targets to static resources or application logic and returns status, metadata, and representation data." },
      { title: "Hypermedia", body: "Documents contain links and controls that identify related resources and possible application actions." },
    ],
    working: ["The browser parses a URL and checks caches or service-worker rules.", "DNS resolves the host and transport security is established.", "The browser sends an HTTP request with method, target, headers, and optional body.", "The server returns a status, headers, and representation.", "The browser parses the document, requests dependent assets, constructs rendering structures, and displays the page."],
    diagram: ["URL", "DNS", "Secure transport", "HTTP", "HTML/CSS/JS", "Rendered document"],
    diagramCaption: "A browser combines naming, transport, HTTP, document parsing, and rendering to present a web resource.",
    example: { title: "Loading an article", body: "The initial HTML response contains links to CSS, scripts, fonts, and images. The browser schedules additional requests, may reuse existing connections, applies cache rules, and renders progressively as dependencies become available." },
    table: { headers: ["Technology", "Role"], rows: [["URL/URI", "Resource identification"], ["HTTP", "Resource transfer semantics"], ["HTML", "Document structure"], ["CSS", "Presentation and layout"], ["JavaScript", "Behavior and application logic"]] },
    important: ["The Web is an application built on the Internet; the terms are not synonyms.", "A URL fragment is normally processed by the client and not sent in the HTTP request.", "Same-origin policy limits cross-origin script access.", "Cookies and web storage maintain client-associated state.", "Caching can occur in browsers, intermediaries, CDNs, and servers.", "Accessibility and semantic HTML are part of correct web-document design."],
    questions: [
      { question: "How does the Web differ from the Internet?", answer: "The Internet is the underlying global internetwork. The Web is one application ecosystem on top of it, using URLs, HTTP, HTML, browsers, and servers." },
      { question: "What happens after a browser receives HTML?", answer: "It parses the document, discovers dependencies, fetches them, builds DOM and style structures, performs layout and painting, and runs scripts under browser security rules." },
      { question: "Why are URLs important?", answer: "They provide a uniform way to identify and locate resources across schemes and servers, allowing links, bookmarks, caches, and APIs to refer to the same resource consistently." },
    ],
    summary: "The Web is a linked resource system built from URLs, HTTP, browsers, servers, and document technologies. A page load coordinates several network and rendering stages rather than one file transfer.",
  },

  http: {
    definition: "Hypertext Transfer Protocol is a stateless application protocol in which a client sends a request method, target, headers, and optional body and a server returns a status, headers, and optional representation.",
    overview: [
      "HTTP defines resource semantics rather than transport reliability. HTTP/1.1 uses textual messages over persistent TCP connections. HTTP/2 uses binary framing and multiplexed streams over one connection. HTTP/3 maps similar semantics onto QUIC over UDP.",
      "Methods express intended operations, status codes summarize results, and headers carry metadata, negotiation, caching, authentication, content representation, and connection-related information.",
    ],
    concepts: [
      { title: "Methods", body: "GET retrieves a representation, HEAD retrieves metadata, POST submits processing data, PUT replaces a target state, PATCH modifies, and DELETE requests removal." },
      { title: "Status classes", body: "1xx is informational, 2xx success, 3xx redirection, 4xx client-side request issue, and 5xx server-side failure." },
      { title: "Statelessness", body: "Each request contains the context needed by the protocol. Cookies, tokens, URLs, and server-side stores implement application sessions above HTTP." },
      { title: "Caching", body: "Cache-Control, validators such as ETag, and conditional requests control reuse and freshness of stored responses." },
    ],
    working: ["A client selects a method and request target.", "Headers describe authority, accepted formats, credentials, caching conditions, and body metadata.", "The server routes the request and performs the resource operation.", "A status code and response metadata describe the result.", "The client consumes, caches, redirects, retries, or reports the representation according to semantics."],
    diagram: ["Method + target", "Request headers", "Server routing", "Status code", "Response headers", "Representation"],
    diagramCaption: "HTTP exchanges self-describing requests and responses around resource semantics.",
    example: { title: "Conditional GET", body: "A browser with a cached representation sends If-None-Match using the stored ETag. If the resource is unchanged, the server returns 304 Not Modified without resending the full body.", code: "GET /notes HTTP/1.1\nHost: example.net\nIf-None-Match: \"v42\"\n\nHTTP/1.1 304 Not Modified\nETag: \"v42\"" },
    table: { headers: ["Status", "Meaning"], rows: [["200 OK", "Successful response"], ["201 Created", "New resource created"], ["301/308", "Permanent redirect"], ["304 Not Modified", "Use cached representation"], ["404 Not Found", "Target not available"], ["500 Internal Server Error", "Server failed processing"]] },
    important: ["HTTP is stateless, but web applications can maintain sessions.", "Safe methods are intended not to change server state; idempotent methods can be repeated with the same intended effect.", "A 404 is an application response, not necessarily a network failure.", "The Host or :authority value supports multiple sites on one address.", "Content-Type describes the representation format; Content-Encoding describes transformations such as compression.", "HTTP/2 stream multiplexing avoids application-level request serialization but TCP loss can still block the connection."],
    questions: [
      { question: "What is the difference between PUT and POST?", answer: "PUT targets a known resource and is defined as idempotent replacement. POST submits data to be processed under the target and often creates a server-chosen resource or triggers a non-idempotent action." },
      { question: "How can HTTP be stateless while websites have login sessions?", answer: "Session state is implemented above HTTP. A cookie or authorization token associates each otherwise independent request with state stored by the client, server, or both." },
      { question: "How does HTTP/3 differ from HTTP/2?", answer: "HTTP/3 uses QUIC over UDP, with transport streams that avoid cross-stream head-of-line blocking after packet loss and integrate encryption and connection migration." },
    ],
    summary: "HTTP defines methods, status codes, metadata, representations, and caching for web resources. Its semantics remain consistent across HTTP/1.1, HTTP/2, and HTTP/3 even though message framing and transport differ.",
  },

  https: {
    definition: "HTTPS is HTTP carried through authenticated encryption, normally TLS, providing confidentiality, integrity, and server identity for web communication.",
    overview: [
      "TLS protects HTTP bytes between endpoints. During the handshake, the client and server negotiate cryptographic parameters, the server presents a certificate, and key agreement derives symmetric traffic keys. Application data then uses efficient authenticated encryption.",
      "Certificate validation connects a requested hostname to a public key through a trust chain rooted in the client's certificate store. HTTPS does not guarantee that a site is honest; it verifies the connection endpoint and protects traffic against network observers and modification.",
    ],
    concepts: [
      { title: "Certificate", body: "An X.509 certificate binds names and a public key under a digital signature from an issuing certification authority." },
      { title: "Key agreement", body: "Modern ephemeral Diffie–Hellman methods derive shared secrets without transmitting the final symmetric key." },
      { title: "Authenticated encryption", body: "Symmetric algorithms protect confidentiality and detect modification for application records." },
      { title: "Forward secrecy", body: "Compromise of a long-term certificate key does not reveal previously recorded sessions when ephemeral key exchange was used." },
    ],
    working: ["The client connects and sends supported TLS versions, algorithms, a key share, and the target server name.", "The server selects parameters and returns its key share and certificate chain.", "The client validates signatures, validity, hostname, trust chain, and policy.", "Both endpoints derive traffic keys and confirm handshake integrity.", "Encrypted HTTP requests and responses are exchanged with authenticated record protection."],
    diagram: ["ClientHello", "ServerHello", "Certificate", "Key derivation", "Handshake finished", "Encrypted HTTP"],
    diagramCaption: "TLS authenticates the server, establishes shared keys, and protects subsequent HTTP traffic.",
    example: { title: "Certificate hostname validation", body: "When opening https://notes.example.net, the browser verifies that the certificate's Subject Alternative Name includes notes.example.net, the chain terminates in a trusted root, signatures are valid, and the certificate is within its validity period." },
    table: { headers: ["Property", "Provided by"], rows: [["Confidentiality", "Symmetric encryption"], ["Integrity", "Authenticated encryption tag"], ["Server authentication", "Certificate and signature validation"], ["Forward secrecy", "Ephemeral key agreement"], ["Application semantics", "HTTP above TLS"]] },
    important: ["HTTPS usually uses TCP 443 for HTTP/1.1 and HTTP/2, while HTTP/3 uses QUIC over UDP 443.", "TLS encrypts HTTP path and headers after the handshake, but IP addressing and some connection metadata remain observable.", "The private key must remain secret and is not sent to clients.", "A certificate authority signs certificate data; it does not carry application traffic.", "Mixed active content weakens page security even when the main document uses HTTPS.", "HSTS tells browsers to use HTTPS and resist protocol downgrade for a domain."],
    questions: [
      { question: "What does HTTPS protect?", answer: "It authenticates the endpoint represented by the certificate and provides confidentiality and integrity for HTTP traffic between TLS endpoints. It does not certify that the site's business or content is trustworthy." },
      { question: "Why are both asymmetric and symmetric cryptography used?", answer: "Public-key methods authenticate and establish secrets without a pre-shared key. Symmetric authenticated encryption is then used for bulk data because it is much faster." },
      { question: "What causes a certificate warning?", answer: "Common causes include hostname mismatch, expiration, an untrusted or incomplete chain, invalid signatures, revoked credentials, or interception by an untrusted middlebox." },
    ],
    summary: "HTTPS combines HTTP with TLS. Certificates authenticate names, key agreement derives fresh secrets, and symmetric authenticated encryption protects the web exchange from observation and modification in transit.",
  },

  ftp: {
    definition: "File Transfer Protocol is a stateful application protocol that uses a persistent TCP control connection and separate TCP data connections for file and directory operations.",
    overview: [
      "FTP sends commands and numeric replies over the control channel, traditionally server TCP port 21. Each listing or file transfer uses a separate data connection. This out-of-band design complicates firewalls and NAT because connection endpoints are negotiated inside application messages.",
      "Active mode has the server initiate the data connection toward the client. Passive mode has the client initiate both connections and is generally easier through NAT. Traditional FTP does not encrypt credentials or data; FTPS adds TLS, while SFTP is a different SSH-based protocol.",
    ],
    concepts: [
      { title: "Control connection", body: "A long-lived TCP connection carries USER, PASS, LIST, RETR, STOR, and related commands with three-digit replies." },
      { title: "Data connection", body: "A separate connection carries one listing or file transfer and is closed afterward in traditional operation." },
      { title: "Active mode", body: "The client supplies a listening endpoint and the server opens the data connection, historically from TCP port 20." },
      { title: "Passive mode", body: "The server supplies a listening endpoint and the client opens the data connection, fitting modern firewalls more naturally." },
    ],
    working: ["The client opens the control connection and authenticates.", "Transfer representation and working directory are selected.", "Active or passive negotiation establishes data-connection parameters.", "A command such as LIST, RETR, or STOR triggers a data connection.", "Data transfer completes, the data connection closes, and the control session can continue."],
    diagram: ["Client", "TCP control :21", "FTP commands", "Data negotiation", "Separate TCP data", "File system"],
    diagramCaption: "FTP separates session control from the connection that carries each listing or file transfer.",
    example: { title: "Passive file download", body: "The client sends PASV or EPSV. The server returns an endpoint, the client connects to it, and RETR causes file bytes to flow over that second connection while status replies remain on the control channel." },
    table: { headers: ["Protocol", "Relationship", "Encryption"], rows: [["FTP", "Original control/data protocol", "No by default"], ["FTPS", "FTP secured with TLS", "TLS"], ["SFTP", "SSH file-transfer subsystem", "SSH; not FTP"], ["TFTP", "Simple UDP file transfer", "No; different protocol"]] },
    important: ["FTP is not the same as SFTP.", "Traditional credentials are sent in clear text.", "Passive mode makes the client initiate both TCP connections.", "Application-aware NAT or wide port ranges may be needed for FTP data channels.", "Binary mode avoids unintended representation conversion.", "HTTPS-based file transfer is now more common for public distribution."],
    questions: [
      { question: "Why does FTP need two connections?", answer: "Its design keeps commands and replies on a persistent control channel while directory listings and file contents use separate data connections." },
      { question: "How do active and passive modes differ?", answer: "In active mode the server initiates the data connection to the client. In passive mode the client initiates it to a server-provided endpoint, which is easier through client-side NAT and firewalls." },
      { question: "Is SFTP secure FTP?", answer: "SFTP is a separate file-transfer protocol implemented as an SSH subsystem. FTPS is the protocol that retains FTP commands and adds TLS protection." },
    ],
    summary: "FTP is a dual-connection file-transfer protocol with active and passive data modes. Its clear-text legacy and NAT complexity have led many deployments toward FTPS, SFTP, or HTTPS alternatives.",
  },

  email: {
    definition: "Internet email is a store-and-forward messaging system in which user agents submit messages to mail servers, transfer agents relay them between domains, and mailbox services provide later access.",
    overview: [
      "Email is not normally sent directly from one user's device to another. A client submits to an outgoing server, which queries DNS MX records and transfers to the recipient domain. The recipient reads from a stored mailbox through IMAP, POP3, or a web interface.",
      "A message has an envelope used during transport and content defined by message headers and a body. MIME extends the content format for attachments, multiple parts, international text, and media types.",
    ],
    concepts: [
      { title: "Agents", body: "A mail user agent composes and reads messages; submission and transfer agents accept and relay; a delivery agent places mail into a mailbox." },
      { title: "Envelope vs headers", body: "SMTP envelope addresses control delivery and can differ from visible From and To headers inside the message." },
      { title: "Store and forward", body: "Servers queue messages and retry temporary failures, allowing asynchronous delivery when the destination is briefly unavailable." },
      { title: "Authentication controls", body: "SPF authorizes sending infrastructure, DKIM signs selected message content, and DMARC defines alignment and receiver policy." },
    ],
    working: ["The user agent submits a message to an authenticated submission server.", "The server evaluates policy, queues the message, and queries DNS MX for the recipient domain.", "SMTP transfers the message through one or more mail exchangers.", "The destination filters and delivers the message into a mailbox.", "The recipient accesses synchronized or downloaded mail using IMAP, POP3, or webmail."],
    diagram: ["Sender MUA", "Submission server", "DNS MX", "SMTP relay", "Recipient mailbox", "IMAP / webmail"],
    diagramCaption: "Email separates message submission, inter-server relay, mailbox delivery, and recipient access.",
    example: { title: "Cross-domain email", body: "A university server accepts a student's authenticated submission, looks up the destination domain MX, sends the message to that exchanger, and records a temporary failure for retry if the remote server is unavailable." },
    table: { headers: ["Component", "Role", "Common protocol"], rows: [["MUA", "Compose and read", "IMAP/SMTP or web"], ["MSA", "Authenticated submission", "SMTP submission"], ["MTA", "Server-to-server relay", "SMTP"], ["Mailbox server", "Store and synchronize", "IMAP/POP3"]] },
    important: ["Visible message headers are distinct from the SMTP delivery envelope.", "Email delivery is asynchronous and may involve queues and retries.", "MIME encodes attachments and multipart content.", "A bounce is a delivery-status notification and must be handled carefully to avoid backscatter.", "Transport encryption protects hops, while end-to-end message encryption requires separate mechanisms.", "Spam controls combine reputation, authentication, content analysis, and user feedback."],
    questions: [
      { question: "Why are MX records used?", answer: "They identify the mail exchangers responsible for accepting email for a domain and provide priorities so senders can choose alternate servers." },
      { question: "What is the difference between envelope and header addresses?", answer: "Envelope addresses are SMTP routing values used for delivery and bounces. Header addresses are message content shown to users and can differ." },
      { question: "What do SPF, DKIM, and DMARC do?", answer: "SPF authorizes sending infrastructure, DKIM adds a domain-associated signature to selected content, and DMARC requires identifier alignment and publishes handling/reporting policy." },
    ],
    summary: "Email uses store-and-forward servers rather than direct user delivery. SMTP moves messages, DNS locates destination exchangers, MIME structures content, and mailbox protocols provide recipient access.",
  },

  smtp: {
    definition: "Simple Mail Transfer Protocol is a text command-and-reply protocol used for message submission and server-to-server store-and-forward email transfer.",
    overview: [
      "An SMTP session identifies the sending host, declares envelope sender and recipients, transfers message content, and receives numeric status replies. Servers queue messages and retry temporary failures rather than requiring both users to be online.",
      "TCP port 25 is used primarily between mail servers. Authenticated submission commonly uses port 587, while port 465 provides implicit TLS submission. STARTTLS upgrades an established plaintext SMTP connection when supported and policy permits.",
    ],
    concepts: [
      { title: "Envelope commands", body: "MAIL FROM defines the return path, and one or more RCPT TO commands identify delivery recipients." },
      { title: "DATA", body: "After recipients are accepted, DATA begins transfer of message headers and body and ends with a protocol terminator." },
      { title: "Reply codes", body: "2xx indicates success, 4xx indicates temporary failure suitable for retry, and 5xx indicates permanent failure." },
      { title: "ESMTP", body: "EHLO discovers extensions such as STARTTLS, authentication, size limits, 8-bit support, and delivery-status features." },
    ],
    working: ["The client establishes TCP and sends EHLO.", "Capabilities are returned and TLS or authentication may be negotiated.", "MAIL FROM and RCPT TO construct the envelope.", "DATA transfers the message headers and body.", "The server returns final status, queues accepted mail, and later relays or delivers it."],
    diagram: ["EHLO", "STARTTLS / AUTH", "MAIL FROM", "RCPT TO", "DATA", "Queue and relay"],
    diagramCaption: "SMTP builds an envelope, transfers message content, and records delivery status through numeric replies.",
    example: { title: "Minimal SMTP exchange", body: "A successful transfer accepts the sender, recipient, and message body. A 250 reply means the server accepted responsibility, not necessarily that the final user has read the message.", code: "C: EHLO sender.example\nS: 250-STARTTLS\nC: MAIL FROM:<a@example>\nC: RCPT TO:<b@example.net>\nC: DATA\nS: 250 Message queued" },
    table: { headers: ["Port", "Typical purpose"], rows: [["25", "Server-to-server relay"], ["587", "Authenticated message submission"], ["465", "Submission with implicit TLS"]] },
    important: ["SMTP sends mail; IMAP and POP3 retrieve or synchronize mailboxes.", "A 4xx response requests later retry, while 5xx is normally permanent.", "Open relays are abused for spam and must not relay arbitrary unauthenticated third-party mail.", "STARTTLS security depends on certificate validation and downgrade-resistant policy.", "The SMTP envelope can differ from visible message headers.", "ESMTP extensions are discovered through EHLO."],
    questions: [
      { question: "Why is SMTP called store and forward?", answer: "A server accepts and stores a queued message, then attempts delivery to the next server. Temporary failure causes later retry without requiring the original client to stay connected." },
      { question: "What is the difference between port 25 and 587?", answer: "Port 25 is primarily for relay between mail servers. Port 587 is for authenticated submission from user agents to their outgoing mail service." },
      { question: "What does a 250 response guarantee?", answer: "It indicates successful completion of the current SMTP command and, after DATA, that the receiving server accepted responsibility for the message. It does not prove final reading." },
    ],
    summary: "SMTP uses a text dialogue to create an envelope, transfer a message, and queue it for delivery. Distinct relay and submission roles, numeric status classes, and ESMTP extensions support modern mail operation.",
  },

  pop3: {
    definition: "Post Office Protocol version 3 is a simple mailbox-access protocol designed primarily to authenticate, list, download, and optionally delete messages from a server.",
    overview: [
      "POP3 suits a download-and-read-offline model. A session moves through authorization, transaction, and update states. The client can retrieve message lists and contents and mark messages for deletion, which is committed when the session ends normally.",
      "Basic POP3 offers limited server-side organization compared with IMAP. Clients may leave copies on the server, but consistent folders, flags, and multi-device state are not central protocol strengths.",
    ],
    concepts: [
      { title: "Authorization state", body: "The client authenticates before mailbox operations are allowed." },
      { title: "Transaction state", body: "Commands list, retrieve, inspect, and mark messages for deletion." },
      { title: "Update state", body: "After QUIT, deletions marked during the transaction are committed." },
      { title: "Transport security", body: "POP3S commonly uses implicit TLS on TCP 995; plaintext POP3 port 110 can be upgraded when supported." },
    ],
    working: ["The client connects and authenticates.", "STAT or LIST obtains mailbox counts and message sizes.", "RETR downloads selected complete messages.", "DELE marks messages for deletion if local-download policy requires it.", "QUIT enters update state, commits changes, and closes the session."],
    diagram: ["Connect", "Authorize", "List mailbox", "Retrieve", "Mark delete", "Update / close"],
    diagramCaption: "POP3 provides a small state machine for downloading messages from one mailbox.",
    example: { title: "Offline mailbox client", body: "A desktop client connects once, downloads new messages, optionally removes them from the server, and reads them later from local storage without maintaining synchronized server folders." },
    table: { headers: ["Command", "Purpose"], rows: [["USER/PASS", "Basic authentication dialogue"], ["STAT", "Mailbox message count and size"], ["LIST", "List message sizes"], ["RETR", "Retrieve a complete message"], ["DELE", "Mark for deletion"], ["QUIT", "Commit and close"]] },
    important: ["POP3 is a retrieval protocol, not a mail-transfer protocol.", "Deletion is normally finalized during the update state.", "Local clients may be configured to leave messages on the server.", "POP3 has limited native folder and flag synchronization.", "TLS is required to protect credentials and message content in transit.", "IMAP is generally better for consistent multi-device mailbox use."],
    questions: [
      { question: "How does POP3 differ from IMAP?", answer: "POP3 primarily downloads messages for local management. IMAP keeps mailboxes and state on the server and synchronizes folders, flags, and partial message access across devices." },
      { question: "When are POP3 deletions applied?", answer: "DELE marks messages during the transaction state. A normal QUIT moves to update state, where the server commits those deletions." },
      { question: "Which ports are associated with POP3?", answer: "TCP 110 is the traditional service and may support a TLS upgrade. TCP 995 is commonly used for implicit TLS POP3S." },
    ],
    summary: "POP3 is a compact mailbox-download protocol organized into authorization, transaction, and update states. Its simplicity favors offline local storage rather than rich synchronized mailbox management.",
  },

  imap: {
    definition: "Internet Message Access Protocol manages mailboxes on a server and synchronizes messages, folders, flags, searches, and partial content across multiple clients.",
    overview: [
      "IMAP treats the server mailbox as the primary store. Clients select folders, fetch headers or body parts, update flags, search server-side, and observe changes without downloading every complete message.",
      "Messages have sequence numbers that can change within a session view and stable unique identifiers scoped to a mailbox. Modern clients must use UIDs correctly to avoid acting on the wrong message after mailbox changes.",
    ],
    concepts: [
      { title: "Mailbox and flags", body: "Server-side folders contain messages with flags such as Seen, Answered, Flagged, Deleted, and Draft." },
      { title: "UID", body: "A unique identifier remains stable for a message within a mailbox as long as the mailbox UIDVALIDITY value remains unchanged." },
      { title: "Partial fetch", body: "Clients can retrieve headers, MIME structure, attachments, or byte ranges without downloading an entire message." },
      { title: "Synchronization", body: "IDLE and extension mechanisms notify clients of changes and reduce repetitive polling." },
    ],
    working: ["The client establishes a protected connection and authenticates.", "It lists mailboxes and selects one for access.", "Status, UID, flags, and selected message parts are fetched.", "Client actions update server-side flags, copies, moves, or deletions.", "The server reports mailbox changes so other devices can synchronize the same state."],
    diagram: ["Authenticate", "List folders", "Select mailbox", "Fetch UID/parts", "Update flags", "Synchronize devices"],
    diagramCaption: "IMAP keeps mailbox state on the server and synchronizes multiple clients around stable identifiers.",
    example: { title: "Reading mail on phone and laptop", body: "The phone marks a message Seen and moves it to a folder. Those server-side changes are later reflected on the laptop because both clients synchronize the same IMAP mailbox state." },
    table: { headers: ["Capability", "POP3", "IMAP"], rows: [["Primary storage", "Often local", "Server"], ["Folders", "Limited", "Server-side"], ["Flags", "Limited", "Rich synchronized flags"], ["Partial retrieval", "Not central", "Supported"], ["Multiple devices", "Awkward", "Designed for it"]] },
    important: ["IMAP synchronizes mailboxes but does not send outgoing mail; SMTP does that.", "Message sequence numbers can change and should not be treated as persistent identifiers.", "UIDs are scoped to a mailbox and interpreted with UIDVALIDITY.", "A Deleted flag and expunge are distinct stages.", "TCP 143 is traditional IMAP; TCP 993 is implicit TLS IMAPS.", "Server-side search can reduce transferred data."],
    questions: [
      { question: "Why does IMAP use UIDs?", answer: "Sequence numbers can change as messages are added or removed. UIDs provide a more stable mailbox-specific identifier for synchronization and cached client state." },
      { question: "Does IMAP send email?", answer: "No. It accesses and manages stored mailboxes. User agents submit outgoing messages through SMTP." },
      { question: "What is partial fetch useful for?", answer: "A client can display headers or text first and download large attachments only on demand, saving bandwidth and improving responsiveness." },
    ],
    summary: "IMAP is a server-centered mailbox synchronization protocol. Folders, flags, UIDs, partial fetch, and change notifications support consistent mail access across several devices.",
  },

  ssh: {
    definition: "Secure Shell is a cryptographic application protocol for authenticated remote login, command execution, file transfer, and encrypted tunneling over an untrusted network.",
    overview: [
      "SSH replaces clear-text remote-access protocols such as Telnet. The transport layer negotiates algorithms, authenticates the server host key, performs key exchange, and establishes encrypted integrity-protected communication. The user-authentication layer then verifies the client.",
      "One SSH connection can multiplex several channels: interactive shells, commands, SFTP, agent forwarding, and local, remote, or dynamic port forwarding. TCP port 22 is conventional.",
    ],
    concepts: [
      { title: "Host key", body: "A persistent server key identifies the host. Clients store known fingerprints and warn when an established identity unexpectedly changes." },
      { title: "User authentication", body: "Passwords, public-key signatures, certificates, and multi-factor methods can authorize a user after the server is authenticated." },
      { title: "Key exchange", body: "Ephemeral algorithms derive fresh symmetric session keys and can provide forward secrecy." },
      { title: "Channels and forwarding", body: "Multiplexed channels carry shells, subsystems, or tunneled TCP connections inside one protected SSH session." },
    ],
    working: ["Client and server exchange protocol versions and negotiate algorithms.", "Key exchange derives shared secrets and the server proves possession of its host private key.", "The client verifies the host key against trusted records.", "The user authenticates with an allowed method.", "Encrypted channels carry interactive, file-transfer, command, or forwarding traffic."],
    diagram: ["Version exchange", "Host key + key exchange", "Server verification", "User authentication", "Encrypted channels", "Shell / SFTP / tunnel"],
    diagramCaption: "SSH authenticates the server first, then the user, before opening protected multiplexed channels.",
    example: { title: "Public-key login", body: "The server stores the user's public key. During authentication the client signs session-related data with the private key. The server verifies the signature without receiving the private key.", code: "ssh user@server.example\n# host key verified\n# user proves private-key possession\n# encrypted shell channel opens" },
    table: { headers: ["Feature", "Purpose"], rows: [["Remote shell", "Interactive administration"], ["Command execution", "Run one remote command"], ["SFTP", "Secure file operations"], ["Local forwarding", "Expose remote service locally"], ["Dynamic forwarding", "SOCKS-style application proxy"]] },
    important: ["A host-key warning can indicate reinstallation, key rotation, address reuse, or interception and must be investigated.", "The private user key remains on the client.", "Disabling password login reduces password-guessing exposure when key management is sound.", "Agent forwarding extends credential capability to a remote host and should be used cautiously.", "Port forwarding can bypass intended network boundaries if policy is weak.", "SSH encryption protects the session, not a compromised endpoint."],
    questions: [
      { question: "Why does SSH authenticate the server before the user?", answer: "The client must know it is sending credentials or signatures to the intended host rather than an interceptor. The host key establishes that server identity." },
      { question: "How does public-key SSH authentication work?", answer: "The server stores a public key and challenges the client to prove possession of the matching private key through a digital signature bound to the session." },
      { question: "What is SSH tunneling?", answer: "It carries another TCP connection through an encrypted SSH channel. Local, remote, and dynamic forwarding choose where the listening endpoint and final destination reside." },
    ],
    summary: "SSH provides authenticated encrypted remote access with host keys, user authentication, negotiated session keys, and multiplexed channels for shells, file transfer, commands, and tunnels.",
  },

  "network-management": {
    definition: "Network management is the continuous process of discovering, configuring, monitoring, securing, troubleshooting, and documenting network devices, links, services, and performance.",
    overview: [
      "A managed network requires more than responding after failure. Telemetry establishes normal behavior, alerts identify meaningful deviation, configuration systems control change, and logs or traces support diagnosis and accountability.",
      "The FCAPS model groups Fault, Configuration, Accounting, Performance, and Security management. Modern operations add automation, source-controlled intent, streaming telemetry, flow records, synthetic tests, and service-level objectives.",
    ],
    concepts: [
      { title: "SNMP", body: "Managers read or write structured management objects and receive notifications. SNMPv3 adds authentication and privacy absent from early versions." },
      { title: "Telemetry and flow data", body: "Counters, events, streaming measurements, NetFlow/IPFIX, and packet captures expose different levels of traffic and device behavior." },
      { title: "Configuration management", body: "Templates, validation, backups, staged rollout, and rollback reduce configuration drift and human error." },
      { title: "Observability", body: "Metrics, logs, traces, topology, and synthetic probes are correlated around user-visible services rather than isolated device alarms." },
    ],
    working: ["Inventory and topology establish what exists and which services depend on it.", "A configuration baseline defines intended state and secure access.", "Monitoring collects health, traffic, capacity, errors, and events.", "Alert rules identify actionable symptoms and start incident response.", "Diagnosis, remediation, validation, documentation, and post-incident review close the operational loop."],
    diagram: ["Discover", "Configure", "Monitor", "Alert", "Remediate", "Review and improve"],
    diagramCaption: "Management is a closed operational loop from inventory and intent to measurement and improvement.",
    example: { title: "Rising interface errors", body: "Monitoring shows increasing CRC errors on one uplink. Operators compare both ends, inspect optics and power levels, replace a damaged component, verify counters stop increasing, and document the failure and change." },
    table: { headers: ["FCAPS area", "Typical activity"], rows: [["Fault", "Detect, isolate, and repair failure"], ["Configuration", "Provision, back up, and audit settings"], ["Accounting", "Measure use and allocation"], ["Performance", "Track capacity, delay, loss, and errors"], ["Security", "Control access and investigate events"]] },
    important: ["Monitoring without a known baseline produces noisy or misleading alerts.", "Device reachability does not prove application availability.", "Configuration backups must be tested for usable restoration.", "Management access belongs on protected networks with strong authentication.", "Time synchronization is essential for correlating logs and events.", "Automation needs validation, limited scope, staged rollout, and rollback."],
    questions: [
      { question: "What is the difference between monitoring and observability?", answer: "Monitoring checks known metrics and conditions. Observability combines diverse telemetry and context so operators can investigate unexpected internal states from system outputs." },
      { question: "Why is configuration management important?", answer: "Manual changes create drift and undocumented dependencies. Controlled templates, review, backups, and rollback make state reproducible and reduce outage risk." },
      { question: "What does SNMP provide?", answer: "It exposes standardized or vendor management objects for polling and configuration and supports asynchronous notifications. Secure deployments prefer SNMPv3 authentication and privacy." },
    ],
    summary: "Network management combines inventory, configuration control, telemetry, alerting, troubleshooting, security, and review. The goal is reliable service behavior, not merely reachable devices.",
  },

  compression: {
    definition: "Compression represents information with fewer bits by removing statistical redundancy, either preserving exact reconstruction or accepting controlled loss of detail.",
    overview: [
      "Lossless compression reconstructs the exact original data and is required for text, programs, protocol data, and archives. Lossy compression discards information judged less important to human perception and is common for audio, images, and video.",
      "Compression reduces transmission time and storage when processing overhead and compressed size are lower than the saved transfer cost. Already compressed or encrypted data often compresses poorly because obvious redundancy has been removed.",
    ],
    concepts: [
      { title: "Lossless coding", body: "Run-length, dictionary, and entropy methods encode repeated patterns or likely symbols without changing the reconstructed data." },
      { title: "Lossy coding", body: "Transforms, quantization, prediction, and perceptual models discard less noticeable information to achieve much higher ratios." },
      { title: "Compression ratio", body: "Original size divided by compressed size measures reduction; protocol overhead and metadata must be included in practical evaluation." },
      { title: "Content and transfer encoding", body: "HTTP distinguishes representation compression such as gzip from hop-by-hop transfer framing." },
    ],
    working: ["The encoder identifies repetition, prediction opportunity, or symbol probability.", "Data is transformed into a representation that concentrates redundancy.", "Lossless coding or quantization plus entropy coding reduces the bit count.", "Metadata describes parameters needed for decoding.", "The receiver reverses the representation exactly or reconstructs an approximation according to the codec."],
    diagram: ["Original data", "Model / transform", "Coding", "Compressed stream", "Decoder", "Exact or approximate output"],
    diagramCaption: "Compression models redundancy before coding a smaller representation for transmission or storage.",
    example: { title: "HTTP response compression", body: "A server compresses repetitive HTML or JSON with gzip or Brotli when the client advertises support. The Content-Encoding header tells the client to decode before interpreting the media type." },
    table: { headers: ["Class", "Exact recovery", "Examples"], rows: [["Lossless", "Yes", "gzip, Brotli, PNG, FLAC"], ["Lossy", "No", "JPEG, AAC, Opus, H.264/AV1"], ["Archive", "Usually lossless", "ZIP, tar.gz"], ["Adaptive streaming", "Lossy media segments", "Multiple video bitrates"]] },
    important: ["Compression and encryption serve different purposes and normally occur in that order.", "Encrypted data is intentionally high entropy and usually cannot be compressed effectively.", "Small payloads may grow after compression metadata and framing.", "Lossy quality depends on content, bitrate, codec, and perceptual model.", "Compression can create side channels when secret and attacker-controlled data share a compression context.", "CPU, memory, latency, and energy costs matter alongside byte reduction."],
    questions: [
      { question: "Why compress before encryption?", answer: "Compression needs visible redundancy. Encryption removes recognizable patterns and produces high-entropy ciphertext, leaving little opportunity for later compression." },
      { question: "When can compression be harmful?", answer: "For tiny or already compressed data, headers and CPU cost can exceed savings. Shared compression contexts can also leak information through size side channels." },
      { question: "How do lossless and lossy compression differ?", answer: "Lossless decoding reproduces every original bit. Lossy coding intentionally removes detail and reconstructs an approximation to achieve greater reduction." },
    ],
    summary: "Compression reduces network and storage cost by encoding redundancy more efficiently. Lossless and lossy methods trade exactness, ratio, processing, latency, and security considerations according to the data type.",
  },

  cryptography: {
    definition: "Cryptography uses mathematical algorithms and managed keys to provide confidentiality, integrity, authentication, and non-repudiation properties for data and communication.",
    overview: [
      "Symmetric encryption uses one secret key for encryption and decryption and efficiently protects bulk data. Asymmetric cryptography uses related public and private keys for signatures, key agreement, and limited encryption operations. Hash functions map arbitrary data to fixed-size digests.",
      "Secure protocols combine primitives rather than using one algorithm alone. TLS authenticates certificates, performs ephemeral key agreement, derives symmetric keys, and applies authenticated encryption. Security depends on randomness, key storage, implementation, protocol context, and endpoint integrity.",
    ],
    concepts: [
      { title: "Confidentiality", body: "Encryption prevents parties without the key from learning plaintext, subject to correct algorithms, modes, nonces, and key protection." },
      { title: "Integrity and authentication", body: "MACs and authenticated encryption detect modification and prove possession of a shared key; signatures verify possession of a private key." },
      { title: "Hashing", body: "Cryptographic hashes are one-way, collision-resistant mappings used inside signatures, integrity structures, and password derivation systems." },
      { title: "Public-key infrastructure", body: "Certificates bind public keys to identities through signed trust chains, policies, validity periods, and revocation mechanisms." },
    ],
    working: ["Security goals and communicating identities are established.", "A trusted key or certificate authenticates the peer or bootstrap process.", "Key agreement derives fresh session secrets using strong randomness.", "A key-derivation function produces separate encryption and integrity-related keys.", "Authenticated encryption protects data with unique nonces, and keys are rotated or destroyed according to policy."],
    diagram: ["Identity", "Certificate / trust", "Key agreement", "Key derivation", "Authenticated encryption", "Verification"],
    diagramCaption: "Secure communication combines authentication, fresh key establishment, derivation, and protected records.",
    example: { title: "Digital signature", body: "A sender hashes a document and signs protocol-defined data with a private key. A verifier uses the public key to validate the signature, confirming integrity and private-key possession without learning the private key." },
    table: { headers: ["Primitive", "Key model", "Primary use"], rows: [["AES / ChaCha20", "Shared secret", "Bulk encryption"], ["HMAC", "Shared secret", "Message authentication"], ["SHA-256", "No secret key", "Digest component"], ["Ed25519 / RSA signatures", "Private sign, public verify", "Digital signatures"], ["(EC)DH", "Private/public contributions", "Key agreement"]] },
    important: ["Encoding and hashing are not encryption.", "Encryption without integrity can permit undetected modification.", "Passwords should be processed with salted, slow password-hashing functions, not general fast hashes alone.", "Nonces must follow the uniqueness or randomness requirement of the selected mode.", "Private keys and symmetric keys require access control, rotation, backup policy, and secure deletion.", "Cryptography cannot protect data on an already compromised endpoint after decryption."],
    questions: [
      { question: "How do hashing and encryption differ?", answer: "Encryption is reversible with an authorized key and provides confidentiality. Hashing is a one-way digest operation used for integrity-related constructions and comparisons, not plaintext recovery." },
      { question: "Why is authenticated encryption preferred?", answer: "It combines confidentiality with integrity and authenticity under one carefully designed construction, preventing attackers from modifying ciphertext without detection." },
      { question: "What is forward secrecy?", answer: "It means later compromise of a long-term authentication key does not expose old recorded sessions because each session used independent ephemeral key agreement secrets." },
    ],
    summary: "Cryptography provides security properties through symmetric algorithms, public-key operations, hashes, signatures, certificates, and key management. Correct protocol composition and endpoint protection matter as much as algorithm choice.",
  },
};
