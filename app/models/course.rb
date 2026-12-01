class Course < ApplicationRecord
  belongs_to :department
  has_many :assignments
  has_and_belongs_to_many :students

  has_one_attached :logo
  has_one_attached :syllabus

end
