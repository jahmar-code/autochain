This project is for an assignment where we have to demonstrate object oriented principles and design a project using java. My idea was to use spring boot for the backend, next.js for the frontend, and design a web app which allows users to login and connect their coinbase account, automate transactions, get notifications, and export order summaries. This project has become far too complicated and the coinbase api is poorly maintained and is difficult to work with. I have lots of school to do on top of this and I have "shot myself in the foot". I have already set up a user login/register feature with authentication. I have allowed users to connect their coinbase account and fetch their data (wallet type, balance). I have stored the user's data and authentication tokens in a Postgres database. This is as far as I have gotten, how should I proceed? Here is the project outline. CS3307A Project Instructions - Fall 2024
The final project for CS3307A is preferred to be completed individually, but students
have the option to work in teams of two maximum. Each individual or team will be
responsible for designing, modeling, and implementing a real-world software system using
Object-Oriented Design and Analysis (OODA) principles in C++. This project offers the
opportunity to apply the concepts learned in class and demonstrate mastery of object-oriented
principles. Students who choose to work in pairs must submit a team contract detailing each
member’s responsibilities, roles, and deadlines to ensure accountability and clarity throughout
the project.
Team Structure & Collaboration
Individual (preferred) or Group Work: Students have the flexibility to choose to work
individually or in teams of two maximum. Those choosing to work in pairs must submit a team
contract outlining each member’s roles, responsibilities, deadlines, and communication. This
contract must be submitted with the project proposal and will help ensure clarity and
accountability throughout the project.
Collaborative Domain: While multiple individuals or groups may work on different aspects
of a larger, domain-related solution (such as contributing to various components of the same
system or problem space), each team or individual must submit their own unique solution.
Collaboration is limited to discussions about the broader domain, and no code or deliverables
may be shared between groups or individuals. This approach allows for parallel work in a
shared context but ensures that each submission is distinct and independently developed.
Therefore, this is not considered group work but rather independent contributions to a
common problem space.
1. Project Overview
Each student will develop a software system that solves a moderately complex problem using
the core concepts of Object-Oriented Design (OOD). This includes:
• Requirements Gathering and Analysis: Understanding the problem you are solving
and collecting relevant requirements to inform the design of the system.
• UML System Modeling: Using UML diagrams (Class Diagrams, Sequence Diagrams,
Use Case Diagrams) to represent the design and behavior of your system.
• Applying Design Patterns: Leveraging at least two creational design patterns
(e.g., Singleton, Factory Method, Abstract Factory) and one structural or behavioral
pattern (e.g., Adapter, Observer, Strategy) to ensure flexibility, scalability, and
maintainability.
• Full System Implementation in C++: Writing clean, efficient, and functional C++
code to bring your design to life, demonstrating a solid understanding of OOD
principles such as encapsulation, inheritance, polymorphism, and abstraction.
Project Scope:
• The project must address a non-trivial, real-world problem. Simple systems like
calculators or basic to-do lists will not meet the complexity requirements.
• You are expected to demonstrate the ability to design a system that is scalable (can be
easily expanded), maintainable (easy to update and refactor), and efficient (handles
operations with optimal use of resources).
• Your system should implement essential object-oriented concepts and demonstrate best
practices, such as error handling, input validation, and proper use of inheritance and
polymorphism.
2. Key Deliverables
The project will be delivered in three phases, each building upon the previous:
1. Project Proposal (20%)
• Due: Oct 22, 2024
• The proposal is a critical first step to outline your understanding of the problem
and your approach to solving it. It must include:
• Problem Statement: A clear and concise description of the problem
your system is solving, including why it is important or relevant.
• System Features: A list of key features that your software will include.
For example, if you're developing an inventory system, features might
include stock tracking, order processing, and report generation.
• Design Approach: An overview of your high-level design. This should
include a discussion on how you plan to apply object-oriented principles
and which design patterns you think are relevant to the system. Mention
key classes and their roles within the system.
• Initial UML Class Diagram: A draft class diagram showing the key
classes, their attributes, methods, and relationships. This diagram should
highlight key object-oriented concepts such as inheritance and
encapsulation.
2. Intermediate Design and Partial Implementation (30%)
• Due: Nov 19, 2024
• This phase involves submitting a detailed system design and a partially
implemented system. The submission must include:
• Complete UML Diagrams: You should submit refined versions of
your UML Class Diagrams and Sequence Diagrams, along with a Use
Case Diagram. These diagrams must clearly represent the relationships
between classes, the interactions between objects, and the flow of
operations.
• Use Case Descriptions: For each use case in your diagram, provide
detailed descriptions that explain the actors, scenarios, and expected
outcomes.
• Partial Implementation in C++: At least 50% of the system should be
implemented by this stage. Key features should be functional, and you
should have implemented some of the critical design patterns. The
implementation should demonstrate the correct use of object-oriented
principles, such as inheritance, polymorphism, and encapsulation.
• Design Rationale Document: A detailed document explaining the
choices made during the design phase. This includes a justification for the
design patterns used and how they help address specific challenges in
your system. For instance, if you’re using a Factory Pattern, explain why
object creation needed to be abstracted.
3. Final Submission (30%)
• Due: Dec 17, 2024
• This is the final submission, where you will deliver a fully implemented system,
including detailed documentation and diagrams. The submission must include:
• Complete System Implementation: The final working software
system implemented in C++. This should include all features outlined in
the proposal, with careful attention to error handling, user input
validation, and system performance. Make sure the code is well-
structured, easy to read, and follows best practices for object-oriented
programming.
• Final UML Diagrams: Submit the complete set of UML Class
Diagrams, Sequence Diagrams, and Use Case Diagrams. These diagrams
should fully reflect the final design of your system, including all classes,
relationships, and interactions.
• Comprehensive Documentation: This document should provide a
thorough explanation of:
• The overall design and how object-oriented principles (such as
inheritance, polymorphism, and encapsulation) were applied.
• The design patterns used, including why each pattern was chosen
and how it improves the system’s design.
• An analysis of how the system addresses key quality attributes
such as scalability, performance, and maintainability.
• Reflection on challenges faced during the development process
and how they were overcome.
• Test cases or a testing report, including how you validated the
system’s correctness and performance.
3. Nature of the Project
Your project must involve a system that solves a moderately complex real-world problem. The
complexity of the system should be sufficient to demonstrate the application of multiple object-
oriented concepts and design patterns. Below are a few detailed example projects to give you
an idea of the scope and expectations:
• Inventory Management System: A software application that tracks inventory levels,
processes orders, and generates reports. The system should support multiple users with
different access levels (e.g., managers vs. regular employees). You could implement the
Factory Method pattern to manage the creation of different product categories and the
Observer pattern to notify users when stock levels are low.
• Online Ticket Booking System: A system that allows users to search for events,
book tickets, and manage their bookings. The system must handle concurrent bookings
and ensure ticket availability is updated in real-time. You could use the Singleton pattern
to manage a single instance of the booking system and the Strategy pattern to handle
different payment methods.
• Task Scheduling Application: An app that allows users to schedule and manage
tasks, with priority levels, reminders, and integration with a calendar system. The system
should allow for dynamic task filtering and sorting. The Command pattern could be used
to implement an undo/redo feature, and the Factory Method pattern to create different
task categories.
• Student Course Registration System: A system where students can register for
courses, track prerequisites, and check seat availability. You could use the Adapter
pattern to interface with a university’s external system for course prerequisites and the
Singleton pattern to manage course registration across multiple users.
4. Evaluation Criteria
Your project will be evaluated based on the following:
• System Design (30%):
• UML Diagrams: How clear, accurate, and detailed your UML diagrams are.
This includes class diagrams, sequence diagrams, and use case diagrams. You will
be assessed on how well your diagrams capture the system’s structure and
behavior.
• Design Patterns: The correct use and justification of design patterns to
address specific system challenges.
• Object-Oriented Principles: How well you applied encapsulation, inheritance,
polymorphism, and abstraction in the design of your system.
• Implementation (50%):
• Correctness: Whether your system works as intended, with all features
implemented and functioning correctly.
• Object-Oriented Programming: Proper use of object-oriented features,
such as inheritance and polymorphism, in your code.
• Design Patterns: Implementation of design patterns and how effectively they
improve system flexibility and maintainability.
• Code Quality: Well-structured, readable, and commented code that adheres to
best practices in C++.\
• Documentation (20%):
• Clarity: How well you explain your design decisions and the reasoning behind
them.
• Design Rationale: A detailed and thoughtful analysis of how you applied OOD
principles and design patterns, and how they contribute to the system’s quality.
• Testing and Validation: Evidence that the system has been thoroughly tested,
with a discussion of how potential issues were handled (e.g., error handling,
input validation).
5. Submission Guidelines
• All deliverables (code, diagrams, and documentation) must be submitted through
Brightspace.
• Source code should be well-commented and submitted as a zip file.
• UML diagrams must be submitted in PDF format.
• Ensure that your documentation is clear and concise, covering all required aspects of
the project.
Rubric for CS3307A Final Project
Deliverable 1: Project Proposal (20%)
Criteria Weight Exemplary (90-
100%)
Proficient (75-
89%)
Satisfactory
(60-74%)
Needs
Improvement
(0-59%)
Problem
Statement
20% Clearly and concisely
defines a relevant,
non-trivial real-
world problem.
Defines a relevant
problem, though
minor aspects may
lack clarity.
Defines a
problem, but
lacks clear
relevance or is
overly simplistic.
Problem is poorly
defined or
irrelevant to the
course objectives.
System
Features
25% Comprehensive and
detailed list of
system features that
align with the
problem statement
and address key
challenges.
Features align with
the problem, but
some key elements
may be
underdeveloped.
Features are
vaguely
described and do
not clearly
address the
problem.
Features are
missing, irrelevant,
or too simplistic to
address the
problem.
Design
Approach
25% Clearly describes the
use of OOD
principles and
identifies
appropriate design
patterns with
justifications.
Describes OOD
principles and
design patterns, but
justifications are
weak or unclear.
Provides a
general design
approach, but
lacks detail or
rationale for
design patterns.
Design approach is
missing or lacks
relevance to OOD
principles and
design patterns.
Initial
UML Class
Diagram
30% Well-structured
class diagram with
clear relationships,
attributes, and
methods; shows
good understanding
of OOD.
Class diagram is
clear but may have
minor structural
issues or missing
elements.
Class diagram is
incomplete or
lacks clarity in
relationships and
structure.
Class diagram is
missing, incorrect,
or does not reflect
OOD principles.