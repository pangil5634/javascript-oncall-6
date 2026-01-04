const ERROR = '[ERROR]';
export const ERROR_MESSAGES = {
  NOT_RANGE_LENGTH: `${ERROR} 월과 시작 요일을 정확하게 입력해주세요.\n`,
  IS_NOT_NUMBER: `${ERROR} 월을 숫자로 정확하게 입력해주세요. (1~12)\n`,
  NOT_RANGE_MONTH: `${ERROR} 월에 대해 1부터 12 사이의 숫자로 정확하게 입력해주세요.\n`,
  NOT_RANGE_DAY: `${ERROR} 시작 요일에 대해 월,화,수,목,금,토 중 하나로 정확하게 입력해주세요.\n`,

  DUPLICATE_PEOPLE: `${ERROR} 중복 인원을 입력할 수 없습니다.\n`,
  NOT_RANGE_NAME_LENGTH: `${ERROR} 이름은 최대 5글자까지 가능합니다.\n`,

  NOTICE_LESS_PEOPLE: `${ERROR} 전체 인원이 최소 5명이 되어야 합니다.\n`,
  NOTICE_MORE_PEOPLE: `${ERROR} 전체 인원이 최대 35명이 되어야 합니다.\n`,
};
