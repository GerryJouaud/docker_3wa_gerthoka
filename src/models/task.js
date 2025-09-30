
class Task {
  constructor(
    id,
    title,
    description,
    completed = false,
    createdAt = new Date()
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = createdAt;
    this.updatedAt = new Date();
  }

  static validate(taskData) {
    const errors = [];

    if (!taskData.title || taskData.title.trim().length === 0) {
      errors.push("Title is required");
    }

    if (taskData.title && taskData.title.length > 100) {
      errors.push("Title must be less than 100 characters");
    }

    if (taskData.description && taskData.description.length > 500) {
      errors.push("Description must be less than 500 characters");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  update(updateData) {
    if (updateData.title !== undefined) {
      this.title = updateData.title;
    }

    if (updateData.description !== undefined) {
      this.description = updateData.description;
    }

    if (updateData.completed !== undefined) {
      this.completed = updateData.completed;
    }
    this.updatedAt = new Date();
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      completed: this.completed,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
    };
  }
}

module.exports = Task;
 