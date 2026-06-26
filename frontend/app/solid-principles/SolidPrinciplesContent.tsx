"use client";

import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCTA from "@/components/blog/BlogCTA";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { useLang } from "@/lib/i18n";
import Link from "next/link";

export const content = {
  en: {
    back: "← Back",
    eyebrow: "Design principles in English",
    title: "SOLID Principles Explained in English: A Guide for Developers",
    subtitle:
      "What each letter stands for, what it means in plain English, and Python code examples showing the difference between SOLID and non-SOLID code.",

    introTitle: "Why SOLID comes up so often in English",
    introBody:
      "If you work on an international team or read English documentation, you will hear SOLID a lot. In pull requests: \"This violates the Single Responsibility Principle.\" In code reviews: \"We should follow the Open/Closed Principle here.\" In technical interviews: \"Can you explain SOLID to me?\"\n\nSOLID is an acronym. Each letter stands for a design principle. These principles were introduced by Robert C. Martin (also known as Uncle Bob) and are widely used in object-oriented programming. Knowing the terms in English is as important as understanding the concepts themselves.",

    tocTitle: "In this article",
    toc: [
      { href: "#single-responsibility", label: "S: Single Responsibility Principle" },
      { href: "#open-closed", label: "O: Open/Closed Principle" },
      { href: "#liskov-substitution", label: "L: Liskov Substitution Principle" },
      { href: "#interface-segregation", label: "I: Interface Segregation Principle" },
      { href: "#dependency-inversion", label: "D: Dependency Inversion Principle" },
      { href: "#in-code-reviews", label: "How to use SOLID terms in code reviews" },
    ],

    vocabTitle: "Vocabulary table",
    vocabSubtitle: "Key terms you will need when talking about SOLID in English:",
    vocabHeaders: ["Term", "Spanish", "Example sentence"],
    vocab: [
      {
        term: "Single Responsibility",
        spanish: "Responsabilidad única",
        example: "This class has too many responsibilities. It should only handle user authentication.",
      },
      {
        term: "Open/Closed",
        spanish: "Abierto/Cerrado",
        example: "We should extend this, not modify it, to follow the Open/Closed Principle.",
      },
      {
        term: "Liskov Substitution",
        spanish: "Sustitución de Liskov",
        example: "A subclass should be usable anywhere the parent class is expected.",
      },
      {
        term: "Interface Segregation",
        spanish: "Segregación de interfaces",
        example: "Clients should not be forced to depend on methods they do not use.",
      },
      {
        term: "Dependency Inversion",
        spanish: "Inversión de dependencias",
        example: "High-level modules should not depend on low-level modules.",
      },
      {
        term: "tight coupling",
        spanish: "acoplamiento fuerte",
        example: "This design is tightly coupled, which makes it hard to test.",
      },
      {
        term: "abstraction",
        spanish: "abstracción",
        example: "We need an abstraction layer between the service and the database.",
      },
      {
        term: "inherit / inheritance",
        spanish: "heredar / herencia",
        example: "This class inherits from the base class but overrides its behavior incorrectly.",
      },
    ],

    sSectionId: "single-responsibility",
    sSectionTitle: "S: Single Responsibility Principle",
    sSectionSubtitle: "S: Principio de Responsabilidad Única",
    sExplain:
      "A class should have only one reason to change. In plain English: each class or function should do one thing and do it well. When you put too many responsibilities in one place, any change to one responsibility can break another.",
    sLabelBad: "Not SOLID: one class doing too much",
    sCodeBad: `class UserManager:
    def create_user(self, username: str, email: str) -> dict:
        # Creates the user in the database
        user = {"username": username, "email": email}
        print(f"Saving user {username} to DB...")  # database logic
        return user

    def send_welcome_email(self, email: str) -> None:
        # Also handles email sending — this is a second responsibility
        print(f"Sending welcome email to {email}...")

    def generate_report(self) -> str:
        # And report generation — a third responsibility
        return "User report: ..."`,
    sBadNote:
      "Problem: UserManager handles user creation, email sending, and report generation. These are three different reasons to change. If the email provider changes, you need to edit this class even though user creation has nothing to do with emails.",
    sLabelGood: "SOLID: one class, one responsibility",
    sCodeGood: `class UserRepository:
    def create_user(self, username: str, email: str) -> dict:
        user = {"username": username, "email": email}
        print(f"Saving user {username} to DB...")
        return user


class EmailService:
    def send_welcome_email(self, email: str) -> None:
        print(f"Sending welcome email to {email}...")


class UserReportService:
    def generate_report(self) -> str:
        return "User report: ..."`,
    sGoodNote:
      "Now each class has a single responsibility. Changing the email provider only touches EmailService. Changing the report format only touches UserReportService.",

    oSectionId: "open-closed",
    oSectionTitle: "O: Open/Closed Principle",
    oSectionSubtitle: "O: Principio Abierto/Cerrado",
    oExplain:
      "Software entities should be open for extension, but closed for modification. In plain English: you should be able to add new behavior without editing existing code. You extend it, you do not rewrite it.",
    oLabelBad: "Not SOLID: adding a new type requires editing existing code",
    oCodeBad: `class DiscountCalculator:
    def calculate(self, order_type: str, price: float) -> float:
        if order_type == "student":
            return price * 0.8  # 20% off
        elif order_type == "employee":
            return price * 0.7  # 30% off
        # Adding "vip" requires editing this function — not closed for modification
        elif order_type == "vip":
            return price * 0.6  # 40% off
        return price`,
    oBadNote:
      "Problem: every time you add a new discount type, you must edit the calculate method. This makes the class fragile and increases the risk of breaking existing logic.",
    oLabelGood: "SOLID: extend without modifying",
    oCodeGood: `from abc import ABC, abstractmethod


class DiscountStrategy(ABC):
    @abstractmethod
    def apply(self, price: float) -> float:
        pass


class StudentDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price * 0.8


class EmployeeDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price * 0.7


class VipDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price * 0.6


class DiscountCalculator:
    def __init__(self, strategy: DiscountStrategy) -> None:
        self.strategy = strategy

    def calculate(self, price: float) -> float:
        return self.strategy.apply(price)`,
    oGoodNote:
      "Now you can add a new discount type by creating a new class. The DiscountCalculator never changes. It is closed for modification but open for extension.",

    lSectionId: "liskov-substitution",
    lSectionTitle: "L: Liskov Substitution Principle",
    lSectionSubtitle: "L: Principio de Sustitución de Liskov",
    lExplain:
      "Objects of a subclass should be replaceable with objects of the parent class without breaking the program. In plain English: if a function works with a Bird, it should still work with any subclass of Bird without unexpected behavior.",
    lLabelBad: "Not SOLID: subclass breaks the parent contract",
    lCodeBad: `class Bird:
    def fly(self) -> str:
        return "I am flying!"


class Penguin(Bird):
    def fly(self) -> str:
        # Penguins cannot fly — this breaks the contract defined by Bird
        raise NotImplementedError("Penguins cannot fly")


def make_bird_fly(bird: Bird) -> str:
    return bird.fly()  # This will crash if called with a Penguin`,
    lBadNote:
      "Problem: Penguin is a Bird, but you cannot substitute a Penguin where a Bird is expected. Calling make_bird_fly(Penguin()) raises an error. The subclass breaks the contract.",
    lLabelGood: "SOLID: subclasses honor the parent contract",
    lCodeGood: `from abc import ABC, abstractmethod


class Bird(ABC):
    @abstractmethod
    def move(self) -> str:
        pass


class Sparrow(Bird):
    def move(self) -> str:
        return "I am flying!"


class Penguin(Bird):
    def move(self) -> str:
        return "I am swimming!"


def make_bird_move(bird: Bird) -> str:
    return bird.move()  # Works with any Bird subclass, no surprises`,
    lGoodNote:
      "Now Penguin and Sparrow both implement move(), but each in their own way. You can safely substitute any Bird subclass without breaking the program.",

    iSectionId: "interface-segregation",
    iSectionTitle: "I: Interface Segregation Principle",
    iSectionSubtitle: "I: Principio de Segregación de Interfaces",
    iExplain:
      "Clients should not be forced to depend on interfaces they do not use. In plain English: do not create one giant interface that forces all implementors to define methods they do not need. Split it into smaller, focused interfaces.",
    iLabelBad: "Not SOLID: one big interface forces unnecessary methods",
    iCodeBad: `from abc import ABC, abstractmethod


class Worker(ABC):
    @abstractmethod
    def work(self) -> None:
        pass

    @abstractmethod
    def eat_lunch(self) -> None:
        pass

    @abstractmethod
    def attend_meeting(self) -> None:
        pass


class Robot(Worker):
    def work(self) -> None:
        print("Robot is working")

    def eat_lunch(self) -> None:
        # Robots do not eat — forced to implement a method that makes no sense
        raise NotImplementedError("Robots do not eat")

    def attend_meeting(self) -> None:
        raise NotImplementedError("Robots do not attend meetings")`,
    iBadNote:
      "Problem: Robot is forced to implement eat_lunch and attend_meeting even though those concepts do not apply. The interface is doing too much.",
    iLabelGood: "SOLID: small, focused interfaces",
    iCodeGood: `from abc import ABC, abstractmethod


class Workable(ABC):
    @abstractmethod
    def work(self) -> None:
        pass


class Feedable(ABC):
    @abstractmethod
    def eat_lunch(self) -> None:
        pass


class Attendable(ABC):
    @abstractmethod
    def attend_meeting(self) -> None:
        pass


class HumanWorker(Workable, Feedable, Attendable):
    def work(self) -> None:
        print("Human is working")

    def eat_lunch(self) -> None:
        print("Human is eating lunch")

    def attend_meeting(self) -> None:
        print("Human is attending the meeting")


class Robot(Workable):
    def work(self) -> None:
        print("Robot is working")
    # No eat_lunch, no attend_meeting — only what it actually needs`,
    iGoodNote:
      "Now Robot only implements Workable. HumanWorker implements all three. Each class only depends on the interfaces it actually uses.",

    dSectionId: "dependency-inversion",
    dSectionTitle: "D: Dependency Inversion Principle",
    dSectionSubtitle: "D: Principio de Inversión de Dependencias",
    dExplain:
      "High-level modules should not depend on low-level modules. Both should depend on abstractions. In plain English: your business logic should not care which specific database or email service you are using. It should talk to an interface, not a concrete implementation.",
    dLabelBad: "Not SOLID: high-level class depends on a concrete implementation",
    dCodeBad: `class MySQLDatabase:
    def save(self, data: dict) -> None:
        print(f"Saving {data} to MySQL...")


class UserService:
    def __init__(self) -> None:
        # Hard-coded dependency on MySQL — cannot switch without editing this class
        self.db = MySQLDatabase()

    def create_user(self, username: str) -> None:
        self.db.save({"username": username})`,
    dBadNote:
      "Problem: UserService is tightly coupled to MySQLDatabase. If you want to switch to PostgreSQL or use a mock in tests, you have to edit UserService. The high-level module depends on the low-level one.",
    dLabelGood: "SOLID: depend on abstractions, not concrete classes",
    dCodeGood: `from abc import ABC, abstractmethod


class Database(ABC):
    @abstractmethod
    def save(self, data: dict) -> None:
        pass


class MySQLDatabase(Database):
    def save(self, data: dict) -> None:
        print(f"Saving {data} to MySQL...")


class PostgreSQLDatabase(Database):
    def save(self, data: dict) -> None:
        print(f"Saving {data} to PostgreSQL...")


class UserService:
    def __init__(self, db: Database) -> None:
        # Depends on the abstraction, not the concrete class
        self.db = db

    def create_user(self, username: str) -> None:
        self.db.save({"username": username})


# Usage: inject whichever implementation you want
service = UserService(db=MySQLDatabase())
test_service = UserService(db=PostgreSQLDatabase())`,
    dGoodNote:
      "Now UserService depends on the Database abstraction. You can inject any database that implements that interface, including a mock in tests. The business logic stays unchanged.",

    codeReviewSectionId: "in-code-reviews",
    codeReviewSectionTitle: "How to use SOLID terms in code reviews and PRs",
    codeReviewSectionSubtitle: "Cómo usar los términos SOLID en code reviews y PRs",
    codeReviewBody:
      "Once you know the vocabulary, you can use it precisely in English code reviews. Here are the most common patterns:",
    codeReviewPhrases: [
      {
        situation: "Pointing out a Single Responsibility violation",
        phrases: [
          "This class is doing too much. Could we split the email logic into a separate service?",
          "This violates the Single Responsibility Principle. The data access and business logic should be separated.",
          "Nit: this function has two responsibilities. It fetches the data and formats it. Worth splitting?",
        ],
      },
      {
        situation: "Suggesting the Open/Closed Principle",
        phrases: [
          "Instead of adding another if/elif here, we could use a strategy pattern to stay open for extension.",
          "If we follow Open/Closed here, we would not need to touch this class every time we add a new type.",
          "Consider extending this with a subclass rather than modifying the base class directly.",
        ],
      },
      {
        situation: "Flagging a Liskov Substitution violation",
        phrases: [
          "This subclass raises an exception where the parent class returns a value. That breaks Liskov Substitution.",
          "The parent class contract says this method always returns a list. The subclass returns None in some cases.",
          "We should be able to use this child class anywhere the parent is expected, but right now we cannot.",
        ],
      },
      {
        situation: "Pointing out an Interface Segregation issue",
        phrases: [
          "This interface is too wide. The Robot class is forced to implement methods it will never use.",
          "Could we split this into two smaller interfaces so clients only depend on what they need?",
          "Following Interface Segregation here would mean Robot only needs to implement work().",
        ],
      },
      {
        situation: "Suggesting Dependency Inversion",
        phrases: [
          "This service is tightly coupled to the MySQL implementation. Could we inject the database as a dependency?",
          "If we depend on the abstraction here instead of the concrete class, this becomes much easier to test.",
          "This is a good candidate for dependency injection. The high-level module should not care which database we use.",
        ],
      },
    ],
    labelSituation: "Situation",
    labelPhrases: "Phrases",

    keyTakeawaysTitle: "Key Takeaways",
    keyTakeaways: [
      "SOLID is an acronym for five design principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.",
      "These terms come up in English-language pull requests, code reviews, and technical interviews: 'This violates SRP' or 'We should follow the Open/Closed Principle here.'",
      "Single Responsibility: each class or module should have one reason to change.",
      "Open/Closed: code should be open for extension but closed for modification.",
      "Dependency Inversion: depend on abstractions, not concrete implementations.",
    ],
    seeAlsoTitle: "Keep learning",
    seeAlsoLinks: [
      { href: "/code-review-comments", label: "Code Review Comments in English: Orders, Suggestions, and What Blocks a Merge" },
      { href: "/talking-about-code", label: "How to Talk About Code in English" },
      { href: "/coding-interviews", label: "Coding Interview Questions Every Developer Should Know" },
      { href: "/system-design-vocabulary", label: "System Design Vocabulary Every Developer Should Know" },
    ],
  },
  es: {
    back: "← Volver",
    eyebrow: "Principios de diseño en inglés",
    title: "Principios SOLID explicados en inglés: guía para developers",
    subtitle:
      "Qué significa cada letra, cómo explicarlo en inglés sencillo y ejemplos de código Python que muestran la diferencia entre código SOLID y no SOLID.",

    introTitle: "Por qué SOLID aparece tanto en inglés",
    introBody:
      "Si trabajas en un equipo internacional o lees documentación en inglés, escucharás SOLID con frecuencia. En pull requests: \"This violates the Single Responsibility Principle.\" En code reviews: \"We should follow the Open/Closed Principle here.\" En entrevistas técnicas: \"Can you explain SOLID to me?\"\n\nSOLID es un acrónimo. Cada letra representa un principio de diseño. Estos principios fueron introducidos por Robert C. Martin (también conocido como Uncle Bob) y se usan ampliamente en programación orientada a objetos. Conocer los términos en inglés es tan importante como entender los conceptos.",

    tocTitle: "En este artículo",
    toc: [
      { href: "#single-responsibility", label: "S: Single Responsibility Principle" },
      { href: "#open-closed", label: "O: Open/Closed Principle" },
      { href: "#liskov-substitution", label: "L: Liskov Substitution Principle" },
      { href: "#interface-segregation", label: "I: Interface Segregation Principle" },
      { href: "#dependency-inversion", label: "D: Dependency Inversion Principle" },
      { href: "#in-code-reviews", label: "Cómo usar los términos SOLID en code reviews" },
    ],

    vocabTitle: "Tabla de vocabulario",
    vocabSubtitle: "Términos clave que necesitarás cuando hables de SOLID en inglés:",
    vocabHeaders: ["Término", "Español", "Frase de ejemplo"],
    vocab: [
      {
        term: "Single Responsibility",
        spanish: "Responsabilidad única",
        example: "This class has too many responsibilities. It should only handle user authentication.",
      },
      {
        term: "Open/Closed",
        spanish: "Abierto/Cerrado",
        example: "We should extend this, not modify it, to follow the Open/Closed Principle.",
      },
      {
        term: "Liskov Substitution",
        spanish: "Sustitución de Liskov",
        example: "A subclass should be usable anywhere the parent class is expected.",
      },
      {
        term: "Interface Segregation",
        spanish: "Segregación de interfaces",
        example: "Clients should not be forced to depend on methods they do not use.",
      },
      {
        term: "Dependency Inversion",
        spanish: "Inversión de dependencias",
        example: "High-level modules should not depend on low-level modules.",
      },
      {
        term: "tight coupling",
        spanish: "acoplamiento fuerte",
        example: "This design is tightly coupled, which makes it hard to test.",
      },
      {
        term: "abstraction",
        spanish: "abstracción",
        example: "We need an abstraction layer between the service and the database.",
      },
      {
        term: "inherit / inheritance",
        spanish: "heredar / herencia",
        example: "This class inherits from the base class but overrides its behavior incorrectly.",
      },
    ],

    sSectionId: "single-responsibility",
    sSectionTitle: "S: Single Responsibility Principle",
    sSectionSubtitle: "S: Principio de Responsabilidad Única",
    sExplain:
      "Una clase debe tener una sola razón para cambiar. En inglés sencillo: cada clase o función debe hacer una sola cosa y hacerla bien. Cuando pones demasiadas responsabilidades en un mismo lugar, cualquier cambio en una de ellas puede romper otra.",
    sLabelBad: "No SOLID: una clase haciendo demasiado",
    sCodeBad: `class UserManager:
    def create_user(self, username: str, email: str) -> dict:
        # Creates the user in the database
        user = {"username": username, "email": email}
        print(f"Saving user {username} to DB...")  # database logic
        return user

    def send_welcome_email(self, email: str) -> None:
        # Also handles email sending — this is a second responsibility
        print(f"Sending welcome email to {email}...")

    def generate_report(self) -> str:
        # And report generation — a third responsibility
        return "User report: ..."`,
    sBadNote:
      "Problema: UserManager gestiona la creación de usuarios, el envío de emails y la generación de informes. Son tres razones diferentes para cambiar. Si cambia el proveedor de email, tienes que editar esta clase aunque la creación de usuarios no tenga nada que ver con los emails.",
    sLabelGood: "SOLID: una clase, una responsabilidad",
    sCodeGood: `class UserRepository:
    def create_user(self, username: str, email: str) -> dict:
        user = {"username": username, "email": email}
        print(f"Saving user {username} to DB...")
        return user


class EmailService:
    def send_welcome_email(self, email: str) -> None:
        print(f"Sending welcome email to {email}...")


class UserReportService:
    def generate_report(self) -> str:
        return "User report: ..."`,
    sGoodNote:
      "Ahora cada clase tiene una única responsabilidad. Cambiar el proveedor de email solo afecta a EmailService. Cambiar el formato del informe solo afecta a UserReportService.",

    oSectionId: "open-closed",
    oSectionTitle: "O: Open/Closed Principle",
    oSectionSubtitle: "O: Principio Abierto/Cerrado",
    oExplain:
      "Las entidades de software deben estar abiertas para la extensión, pero cerradas para la modificación. En inglés sencillo: debes poder añadir nuevo comportamiento sin editar el código existente. Lo extiendes, no lo reescribes.",
    oLabelBad: "No SOLID: añadir un nuevo tipo requiere editar código existente",
    oCodeBad: `class DiscountCalculator:
    def calculate(self, order_type: str, price: float) -> float:
        if order_type == "student":
            return price * 0.8  # 20% off
        elif order_type == "employee":
            return price * 0.7  # 30% off
        # Adding "vip" requires editing this function — not closed for modification
        elif order_type == "vip":
            return price * 0.6  # 40% off
        return price`,
    oBadNote:
      "Problema: cada vez que añades un nuevo tipo de descuento, tienes que editar el método calculate. Esto hace la clase frágil y aumenta el riesgo de romper la lógica existente.",
    oLabelGood: "SOLID: extender sin modificar",
    oCodeGood: `from abc import ABC, abstractmethod


class DiscountStrategy(ABC):
    @abstractmethod
    def apply(self, price: float) -> float:
        pass


class StudentDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price * 0.8


class EmployeeDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price * 0.7


class VipDiscount(DiscountStrategy):
    def apply(self, price: float) -> float:
        return price * 0.6


class DiscountCalculator:
    def __init__(self, strategy: DiscountStrategy) -> None:
        self.strategy = strategy

    def calculate(self, price: float) -> float:
        return self.strategy.apply(price)`,
    oGoodNote:
      "Ahora puedes añadir un nuevo tipo de descuento creando una nueva clase. DiscountCalculator nunca cambia. Está cerrada para la modificación pero abierta para la extensión.",

    lSectionId: "liskov-substitution",
    lSectionTitle: "L: Liskov Substitution Principle",
    lSectionSubtitle: "L: Principio de Sustitución de Liskov",
    lExplain:
      "Los objetos de una subclase deben poder reemplazar a los objetos de la clase padre sin romper el programa. En inglés sencillo: si una función funciona con un Bird, también debe funcionar con cualquier subclase de Bird sin comportamientos inesperados.",
    lLabelBad: "No SOLID: la subclase rompe el contrato del padre",
    lCodeBad: `class Bird:
    def fly(self) -> str:
        return "I am flying!"


class Penguin(Bird):
    def fly(self) -> str:
        # Penguins cannot fly — this breaks the contract defined by Bird
        raise NotImplementedError("Penguins cannot fly")


def make_bird_fly(bird: Bird) -> str:
    return bird.fly()  # This will crash if called with a Penguin`,
    lBadNote:
      "Problema: Penguin es un Bird, pero no puedes sustituir un Penguin donde se espera un Bird. Llamar a make_bird_fly(Penguin()) lanza un error. La subclase rompe el contrato.",
    lLabelGood: "SOLID: las subclases respetan el contrato del padre",
    lCodeGood: `from abc import ABC, abstractmethod


class Bird(ABC):
    @abstractmethod
    def move(self) -> str:
        pass


class Sparrow(Bird):
    def move(self) -> str:
        return "I am flying!"


class Penguin(Bird):
    def move(self) -> str:
        return "I am swimming!"


def make_bird_move(bird: Bird) -> str:
    return bird.move()  # Works with any Bird subclass, no surprises`,
    lGoodNote:
      "Ahora Penguin y Sparrow implementan move(), pero cada una a su manera. Puedes sustituir con seguridad cualquier subclase de Bird sin romper el programa.",

    iSectionId: "interface-segregation",
    iSectionTitle: "I: Interface Segregation Principle",
    iSectionSubtitle: "I: Principio de Segregación de Interfaces",
    iExplain:
      "Los clientes no deben verse obligados a depender de interfaces que no usan. En inglés sencillo: no crees una interfaz gigante que fuerce a todos los implementadores a definir métodos que no necesitan. Divídela en interfaces más pequeñas y enfocadas.",
    iLabelBad: "No SOLID: una interfaz grande fuerza métodos innecesarios",
    iCodeBad: `from abc import ABC, abstractmethod


class Worker(ABC):
    @abstractmethod
    def work(self) -> None:
        pass

    @abstractmethod
    def eat_lunch(self) -> None:
        pass

    @abstractmethod
    def attend_meeting(self) -> None:
        pass


class Robot(Worker):
    def work(self) -> None:
        print("Robot is working")

    def eat_lunch(self) -> None:
        # Robots do not eat — forced to implement a method that makes no sense
        raise NotImplementedError("Robots do not eat")

    def attend_meeting(self) -> None:
        raise NotImplementedError("Robots do not attend meetings")`,
    iBadNote:
      "Problema: Robot está obligado a implementar eat_lunch y attend_meeting aunque esos conceptos no le aplican. La interfaz hace demasiado.",
    iLabelGood: "SOLID: interfaces pequeñas y enfocadas",
    iCodeGood: `from abc import ABC, abstractmethod


class Workable(ABC):
    @abstractmethod
    def work(self) -> None:
        pass


class Feedable(ABC):
    @abstractmethod
    def eat_lunch(self) -> None:
        pass


class Attendable(ABC):
    @abstractmethod
    def attend_meeting(self) -> None:
        pass


class HumanWorker(Workable, Feedable, Attendable):
    def work(self) -> None:
        print("Human is working")

    def eat_lunch(self) -> None:
        print("Human is eating lunch")

    def attend_meeting(self) -> None:
        print("Human is attending the meeting")


class Robot(Workable):
    def work(self) -> None:
        print("Robot is working")
    # No eat_lunch, no attend_meeting — only what it actually needs`,
    iGoodNote:
      "Ahora Robot solo implementa Workable. HumanWorker implementa las tres. Cada clase solo depende de las interfaces que realmente usa.",

    dSectionId: "dependency-inversion",
    dSectionTitle: "D: Dependency Inversion Principle",
    dSectionSubtitle: "D: Principio de Inversión de Dependencias",
    dExplain:
      "Los módulos de alto nivel no deben depender de los de bajo nivel. Ambos deben depender de abstracciones. En inglés sencillo: tu lógica de negocio no debería importarle qué base de datos o servicio de email estás usando. Debe hablar con una interfaz, no con una implementación concreta.",
    dLabelBad: "No SOLID: la clase de alto nivel depende de una implementación concreta",
    dCodeBad: `class MySQLDatabase:
    def save(self, data: dict) -> None:
        print(f"Saving {data} to MySQL...")


class UserService:
    def __init__(self) -> None:
        # Hard-coded dependency on MySQL — cannot switch without editing this class
        self.db = MySQLDatabase()

    def create_user(self, username: str) -> None:
        self.db.save({"username": username})`,
    dBadNote:
      "Problema: UserService está fuertemente acoplado a MySQLDatabase. Si quieres cambiar a PostgreSQL o usar un mock en los tests, tienes que editar UserService. El módulo de alto nivel depende del de bajo nivel.",
    dLabelGood: "SOLID: depender de abstracciones, no de clases concretas",
    dCodeGood: `from abc import ABC, abstractmethod


class Database(ABC):
    @abstractmethod
    def save(self, data: dict) -> None:
        pass


class MySQLDatabase(Database):
    def save(self, data: dict) -> None:
        print(f"Saving {data} to MySQL...")


class PostgreSQLDatabase(Database):
    def save(self, data: dict) -> None:
        print(f"Saving {data} to PostgreSQL...")


class UserService:
    def __init__(self, db: Database) -> None:
        # Depends on the abstraction, not the concrete class
        self.db = db

    def create_user(self, username: str) -> None:
        self.db.save({"username": username})


# Usage: inject whichever implementation you want
service = UserService(db=MySQLDatabase())
test_service = UserService(db=PostgreSQLDatabase())`,
    dGoodNote:
      "Ahora UserService depende de la abstracción Database. Puedes inyectar cualquier base de datos que implemente esa interfaz, incluido un mock en los tests. La lógica de negocio no cambia.",

    codeReviewSectionId: "in-code-reviews",
    codeReviewSectionTitle: "Cómo usar los términos SOLID en code reviews y PRs",
    codeReviewSectionSubtitle: "How to use SOLID terms in code reviews and PRs",
    codeReviewBody:
      "Una vez que conoces el vocabulario, puedes usarlo con precisión en code reviews en inglés. Estos son los patrones más comunes:",
    codeReviewPhrases: [
      {
        situation: "Señalar una violación del Single Responsibility",
        phrases: [
          "This class is doing too much. Could we split the email logic into a separate service?",
          "This violates the Single Responsibility Principle. The data access and business logic should be separated.",
          "Nit: this function has two responsibilities. It fetches the data and formats it. Worth splitting?",
        ],
      },
      {
        situation: "Sugerir el principio Open/Closed",
        phrases: [
          "Instead of adding another if/elif here, we could use a strategy pattern to stay open for extension.",
          "If we follow Open/Closed here, we would not need to touch this class every time we add a new type.",
          "Consider extending this with a subclass rather than modifying the base class directly.",
        ],
      },
      {
        situation: "Señalar una violación de Liskov Substitution",
        phrases: [
          "This subclass raises an exception where the parent class returns a value. That breaks Liskov Substitution.",
          "The parent class contract says this method always returns a list. The subclass returns None in some cases.",
          "We should be able to use this child class anywhere the parent is expected, but right now we cannot.",
        ],
      },
      {
        situation: "Señalar un problema de Interface Segregation",
        phrases: [
          "This interface is too wide. The Robot class is forced to implement methods it will never use.",
          "Could we split this into two smaller interfaces so clients only depend on what they need?",
          "Following Interface Segregation here would mean Robot only needs to implement work().",
        ],
      },
      {
        situation: "Sugerir Dependency Inversion",
        phrases: [
          "This service is tightly coupled to the MySQL implementation. Could we inject the database as a dependency?",
          "If we depend on the abstraction here instead of the concrete class, this becomes much easier to test.",
          "This is a good candidate for dependency injection. The high-level module should not care which database we use.",
        ],
      },
    ],
    labelSituation: "Situación",
    labelPhrases: "Frases",

    keyTakeawaysTitle: "Puntos clave",
    keyTakeaways: [
      "SOLID es un acrónimo de cinco principios de diseño: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation y Dependency Inversion.",
      "Estos términos aparecen en pull requests, code reviews y entrevistas técnicas en inglés: 'This violates SRP' o 'We should follow the Open/Closed Principle here.'",
      "Single Responsibility: cada clase o módulo debe tener una sola razón para cambiar.",
      "Open/Closed: el código debe estar abierto a la extensión pero cerrado a la modificación.",
      "Dependency Inversion: depende de abstracciones, no de implementaciones concretas.",
    ],
    seeAlsoTitle: "Sigue aprendiendo",
    seeAlsoLinks: [
      { href: "/code-review-comments", label: "Comentarios en code reviews en inglés: órdenes, sugerencias y qué bloquea un merge" },
      { href: "/talking-about-code", label: "Cómo hablar sobre código en inglés" },
      { href: "/coding-interviews", label: "Preguntas de entrevistas técnicas que todo developer debería conocer" },
      { href: "/system-design-vocabulary", label: "Vocabulario de diseño de sistemas que todo developer debería conocer" },
    ],
  },
};

function CodeBlock({ code, label, variant }: { code: string; label: string; variant: "bad" | "good" }) {
  const borderColor = variant === "bad" ? "border-red-200" : "border-green-200";
  const labelColor = variant === "bad" ? "text-red-500" : "text-green-600";
  const bgColor = variant === "bad" ? "bg-red-50" : "bg-green-50";

  return (
    <div className={`border ${borderColor} rounded-2xl overflow-hidden mb-2`}>
      <div className={`px-4 py-2 ${bgColor} border-b ${borderColor}`}>
        <span className={`text-xs font-semibold uppercase tracking-wide ${labelColor}`}>{label}</span>
      </div>
      <pre className="bg-gray-950 overflow-x-auto p-5 text-sm leading-relaxed">
        <code className="text-gray-100 font-mono">{code}</code>
      </pre>
    </div>
  );
}

export default function SolidPrinciplesContent() {
  const { lang } = useLang();
  const C = content[lang];

  const principles = [
    {
      id: C.sSectionId,
      title: C.sSectionTitle,
      subtitle: C.sSectionSubtitle,
      explain: C.sExplain,
      labelBad: C.sLabelBad,
      codeBad: C.sCodeBad,
      badNote: C.sBadNote,
      labelGood: C.sLabelGood,
      codeGood: C.sCodeGood,
      goodNote: C.sGoodNote,
    },
    {
      id: C.oSectionId,
      title: C.oSectionTitle,
      subtitle: C.oSectionSubtitle,
      explain: C.oExplain,
      labelBad: C.oLabelBad,
      codeBad: C.oCodeBad,
      badNote: C.oBadNote,
      labelGood: C.oLabelGood,
      codeGood: C.oCodeGood,
      goodNote: C.oGoodNote,
    },
    {
      id: C.lSectionId,
      title: C.lSectionTitle,
      subtitle: C.lSectionSubtitle,
      explain: C.lExplain,
      labelBad: C.lLabelBad,
      codeBad: C.lCodeBad,
      badNote: C.lBadNote,
      labelGood: C.lLabelGood,
      codeGood: C.lCodeGood,
      goodNote: C.lGoodNote,
    },
    {
      id: C.iSectionId,
      title: C.iSectionTitle,
      subtitle: C.iSectionSubtitle,
      explain: C.iExplain,
      labelBad: C.iLabelBad,
      codeBad: C.iCodeBad,
      badNote: C.iBadNote,
      labelGood: C.iLabelGood,
      codeGood: C.iCodeGood,
      goodNote: C.iGoodNote,
    },
    {
      id: C.dSectionId,
      title: C.dSectionTitle,
      subtitle: C.dSectionSubtitle,
      explain: C.dExplain,
      labelBad: C.dLabelBad,
      codeBad: C.dCodeBad,
      badNote: C.dBadNote,
      labelGood: C.dLabelGood,
      codeGood: C.dCodeGood,
      goodNote: C.dGoodNote,
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link
            href="/blog"
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block"
          >
            {C.back}
          </Link>

          <p className="text-sm font-semibold uppercase tracking-wide text-[rgb(255,55,1)] mb-4">
            {C.eyebrow}
          </p>
          <h1 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">{C.title}</h1>
          <p className="text-xl text-gray-500 leading-relaxed mb-8">{C.subtitle}</p>

          <div className="bg-orange-50 border border-[rgb(255,55,1)] rounded-2xl p-6 mb-10">
            <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-4">{C.keyTakeawaysTitle}</h3>
            <ul className="space-y-2">
              {C.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(255,55,1)] shrink-0" />
                  <span className="text-[15px] text-[#1a1a1a]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Intro */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.introTitle}</h2>
            {C.introBody.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg text-gray-600 leading-relaxed mb-4">
                {para}
              </p>
            ))}
          </section>

          {/* Table of contents */}
          <section className="mb-16 border border-gray-100 rounded-2xl p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">{C.tocTitle}</h2>
            <ol className="space-y-2">
              {C.toc.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="text-[rgb(255,55,1)] hover:underline font-medium"
                  >
                    {i + 1}. {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Vocabulary table */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{C.vocabTitle}</h2>
            <p className="text-gray-500 mb-6">{C.vocabSubtitle}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    {C.vocabHeaders.map((h, i) => (
                      <th
                        key={i}
                        className="text-left py-3 px-4 text-gray-500 font-semibold uppercase tracking-wide text-xs"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {C.vocab.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                      <td className="py-3 px-4 font-semibold text-gray-800 whitespace-nowrap font-mono">
                        {row.term}
                      </td>
                      <td className="py-3 px-4 text-gray-600 whitespace-nowrap">{row.spanish}</td>
                      <td className="py-3 px-4 text-gray-600 italic">{row.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* One section per principle */}
          {principles.map((p) => (
            <section key={p.id} id={p.id} className="mb-20 scroll-mt-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{p.title}</h2>
              <p className="text-base text-gray-400 mb-6 italic">{p.subtitle}</p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">{p.explain}</p>

              <CodeBlock code={p.codeBad} label={p.labelBad} variant="bad" />
              <p className="text-sm text-gray-500 italic mb-8 px-1">{p.badNote}</p>

              <CodeBlock code={p.codeGood} label={p.labelGood} variant="good" />
              <p className="text-sm text-gray-500 italic px-1">{p.goodNote}</p>
            </section>
          ))}

          {/* Code review phrases */}
          <section id={C.codeReviewSectionId} className="mb-16 scroll-mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">{C.codeReviewSectionTitle}</h2>
            <p className="text-base text-gray-400 mb-6 italic">{C.codeReviewSectionSubtitle}</p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{C.codeReviewBody}</p>
            <div className="space-y-6">
              {C.codeReviewPhrases.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl p-6">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">{item.situation}</h3>
                  <ul className="space-y-2">
                    {item.phrases.map((phrase, j) => (
                      <li
                        key={j}
                        className="font-mono text-sm bg-gray-50 rounded-lg px-4 py-2 text-gray-700"
                      >
                        &quot;{phrase}&quot;
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* See also */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{C.seeAlsoTitle}</h2>
            <ul className="space-y-3">
              {C.seeAlsoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[rgb(255,55,1)] hover:underline font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <BlogCTA />
          <div className="mt-16">
            <BlogAuthor />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
