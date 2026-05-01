/**
 * Response DTO for GET /api/stories?category={category}
 * Returns stories grouped by region
 */
export class GetStoriesByCategoryResponse {
  constructor(data) {
    this.region = data.region;
    this.stories = data.stories.map(s => new StoryCategoryDTO(s));
  }
}

/**
 * Response DTO for POST /api/stories
 * Returns info about the created story
 */
export class PostStoriesResponse {
  constructor(data) {
    this.message = data.message;
    this.storyId = data.storyId;
    this.quizIds = data.quizIds;
    this.audioFile = data.audioFile;
  }
}

/**
 * DTO for Story with category and quiz data
 * Used in various API responses
 */
export class StoryCategoryDTO {
  constructor(story) {
    this.id = story.id;
    this.title = story.title;
    this.audio = story.audio;
    this.region = story.region;
    this.category = story.category;
    this.score = story.score;
    this.completed = story.completed;
    this.userID = story.userID;
    this.viewed = story.viewed;
    this.createdAt = story.createdAt;
    this.quiz = (story.quiz || []).map(q => new QuizDTO(q));
  }
}

/**
 * DTO for Quiz data
 */
export class QuizDTO {
  constructor(quiz) {
    this.id = quiz.id;
    this.question = quiz.question;
    this.option1 = quiz.option1;
    this.option2 = quiz.option2;
    this.option3 = quiz.option3;
    this.option4 = quiz.option4;
    this.correct = quiz.correct;
    this.hint = quiz.hint;
  }
}

/**
 * Request DTO for POST /api/stories
 * Data for creating a new story (for FormData construction)
 */
export class CreateStoryRequest {
  constructor(title, region, category, userID, audioFile, quizzes) {
    this.title = title;
    this.region = region;
    this.category = category;
    this.userID = userID;
    this.audioFile = audioFile; // File object
    this.quiz = quizzes; // Array of CreateQuizRequest
  }

  /**
   * Converts this request to FormData for multipart upload
   */
  toFormData() {
    const formData = new FormData();
    formData.append('title', this.title);
    formData.append('region', this.region);
    formData.append('category', this.category);
    formData.append('userID', this.userID);
    formData.append('audio', this.audioFile);
    formData.append('quiz', JSON.stringify(this.quiz));
    return formData;
  }
}

/**
 * Request DTO for Quiz questions when creating a story
 */
export class CreateQuizRequest {
  constructor(question, option1, option2, option3, option4, correct, hint) {
    this.question = question;
    this.option1 = option1;
    this.option2 = option2;
    this.option3 = option3;
    this.option4 = option4;
    this.correct = correct;
    this.hint = hint;
  }
}

/**
 * Response DTO for GET /api/regions/:region
 */
export class RegionInfoResponse {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;
  }
}

/**
 * Response DTO for GET /api/dictionary/:region
 */
export class DictionaryWordDTO {
  constructor(word) {
    this.id = word.id;
    this.word = word.word;
    this.translation = word.translation;
    this.region = word.region;
  }
}

/**
 * Response DTO for GET /api/regions
 */
export class RegionDTO {
  constructor(region) {
    this.id = region.id;
    this.name = region.name;
    this.description = region.description;
  }
}

/**
 * Response DTO for GET /api/stories/count/:category
 */
export class StoriesCountResponse {
  constructor(countMap) {
    // countMap is an object { region: count, ... }
    this.counts = countMap;
  }
}

/**
 * Request DTO for POST /api/stories/:storyId/quiz-result
 */
export class SubmitQuizResultRequest {
  constructor(score, totalQuizzes) {
    this.score = score;
    this.totalQuizzes = totalQuizzes;
  }
}

/**
 * Response DTO for POST /api/stories/:storyId/quiz-result
 */
export class SubmitQuizResultResponse {
  constructor(data) {
    this.success = data.success;
    this.message = data.message;
    this.score = data.score;
    this.totalQuizzes = data.totalQuizzes;
    this.completed = data.completed;
  }
}