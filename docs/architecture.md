# Project architecture baseline

## Status and provenance

This baseline summarizes Lab 2 design material for planning TASK-001 and TASK-003. Source: `work/Ементян_ЛР2_Отчет.txt`, section 6 (report lines 417–535), ADR sections, and Lab 3 task cards. It is not evidence that a code repository or implementation exists. Existing accepted ADRs remain authoritative; agents must not change their decisions without a human decision (PР12).

## System shape

The system is a modular monolith. Client components call one API over HTTPS. Server-side business rules are centralized so web, mobile, and staff interfaces share the same results. Every server module exposes a declared interface. Modules own their data; cross-module access is through the owning module's interface, except the reports module may read other modules' tables without modifying them.

## Components and responsibilities

| Component/module | Responsibility | Main dependencies or boundary |
|---|---|---|
| Client application | Web/mobile menu, order, profile, history, consent withdrawal, map display | API; map base is the documented direct-client exception |
| Staff interface | Waiter, kitchen, courier, support workflows | API |
| Admin panel | Menu, staff, orders, reports administration | API |
| API | Accept requests, validate shape, invoke application modules | Application module interfaces and access module |
| Access module | Login, sessions, role checks, employee accounts | Customer module and database |
| Catalog module | Cafes, menus, dish options, photos | Database and file storage |
| Delivery module | Zones, delivery price, map service calls | Database and mapping service |
| Orders module | Create/change orders, status, discounts, prepayment, courier assignment, consent, guest keys, anonymization, scheduled order tasks | Catalog, delivery, notifications, database |
| Customers module | Customer profiles/passwords, history, consent withdrawal, scheduled deletion | Orders, notifications, database |
| Notifications module | SMS queue and background sending with retries | Database and SMS service |
| Reports module | Period reports and `.xlsx` export | Read-only access to database tables |

## Declared server interfaces

| Interface | Owner | Operations summarized from Lab 2 |
|---|---|---|
| IMenu | Catalog | Cafe list, cafe menu, item validation/pricing, menu changes |
| IDelivery | Delivery | Cafe zones, zone and delivery price for address |
| IOrders | Orders | Create, calculate/change order, list, status change, take for delivery, mark prepayment, anonymize, scheduled deletion |
| ICustomers | Customers | Profile, password check, history, consent withdrawal |
| IAccess | Access | Login, permission checks, employee management |
| INotify | Notifications | Queue message, clear message personal data, remove messages for deleted order |
| IReports | Reports | Generate and export report |

## Decisions relevant to this change

- ADR-001: server is a modular monolith.
- ADR-003: client stack uses React and React Native with TypeScript.
- ADR-004: REST API over HTTPS; screens refresh by polling. The API description must track routes under PР03.
- ADR-010: server platform is Node.js and TypeScript.

These identifiers are summarized from the reports; consult the original ADR records before making implementation choices. Do not assume the framework, package manager, folder names, validation library, or health path from this summary.
