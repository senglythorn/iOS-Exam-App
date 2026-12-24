export interface Todo {
  id: number;
  content: string;
}

export interface Meta {
  totalCount: number;
}

export interface Student {
  testId: number;
  nameInKhmer: string;
  nameInEnglish: string;
  lisense: string;
  photoUrl: string;
  role: string;
}

export interface NumberData {
  value: number;
}

export interface Photo {
  name: string;
  url: string;
}

export interface LicenseType {
  value: string;
  slot: string;
}

export interface QuestionTypes {
  code: string;
  name: string;
  img: string;
  path: string;
  status: boolean;
}

export interface Question {
  questionNo: number;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  answer: string;
  questionTypeId: string;
  questionType: string;
  vehicleType: string;
  imageUrl: string;
  seleted: boolean;
  selectedAnswer: string;
  createdAt: string;
}
