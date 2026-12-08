module CoursesHelper

  def logo_or_default_image(course, options = {})
    if course.logo.attached?
      image_tag course.logo.variant(resize_to_limit: [100, 100])
    else
      if options[:format] == :icon
        '<i class="bi bi-info-circle"></i>'.html_safe
      else
        image_tag(asset_path("info-circle.svg"), :class => "default-image")
      end
    end
  end
end
