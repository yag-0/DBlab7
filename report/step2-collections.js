// Створення колекції користувачів
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["username", "email", "password_hash", "role", "created_at"],
      properties: {
        username: {
          bsonType: "string",
          minLength: 3,
          maxLength: 30,
          description: "Ім'я користувача має бути рядком від 3 до 30 символів"
        },
        email: {
          bsonType: "string",
          pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
          description: "Email має відповідати стандартному формату"
        },
        password_hash: {
          bsonType: "string",
          minLength: 60,
          description: "Хеш пароля обов'язковий"
        },
        role: {
          enum: ["admin", "author", "reader"],
          description: "Роль має бути одна з: admin, author, reader"
        },
        status: {
          enum: ["active", "suspended", "deleted"],
          description: "Статус користувача"
        },
        created_at: {
          bsonType: "date",
          description: "Дата створення обов'язкова"
        }
      }
    }
  }
});

// Створення колекції постів
db.createCollection("posts", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title", "content", "author", "created_at", "status"],
      properties: {
        title: {
          bsonType: "string",
          minLength: 3,
          maxLength: 200,
          description: "Назва має бути від 3 до 200 символів"
        },
        slug: {
          bsonType: "string",
          pattern: "^[a-z0-9-]+$",
          description: "Slug має містити тільки малі літери, цифри та дефіси"
        },
        content: {
          bsonType: "string",
          minLength: 100,
          description: "Контент має містити мінімум 100 символів"
        },
        author: {
          bsonType: "object",
          required: ["user_id", "username"],
          properties: {
            user_id: { bsonType: "objectId" },
            username: { bsonType: "string" }
          }
        },
        status: {
          enum: ["draft", "published", "archived"],
          description: "Статус посту"
        },
        created_at: {
          bsonType: "date"
        }
      }
    }
  }
});

// Створення колекції категорій
db.createCollection("categories", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "slug", "created_at"],
      properties: {
        name: {
          bsonType: "string",
          minLength: 2,
          maxLength: 50
        },
        slug: {
          bsonType: "string",
          pattern: "^[a-z0-9-]+$"
        },
        created_at: {
          bsonType: "date"
        }
      }
    }
  }
});

