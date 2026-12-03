class Assignment < ApplicationRecord
  belongs_to :course
  has_many :submissions, :class_name => "AssignmentSubmission"

  validates_presence_of :title

  before_create :set_sort_order

  private

  def set_sort_order
    if course.assignments.count > 0
      max = course.assignments.pluck(:sort_index).max
      self.sort_index = max + 1
    else
      self.sort_index = 0
    end
  end

end
