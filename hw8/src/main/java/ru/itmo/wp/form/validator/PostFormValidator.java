package ru.itmo.wp.form.validator;

import org.springframework.stereotype.Component;
import org.springframework.validation.Errors;
import org.springframework.validation.Validator;
import ru.itmo.wp.form.PostForm;

@Component
public class PostFormValidator implements Validator {
    @Override
    public boolean supports(Class<?> clazz) {
        return PostForm.class.isAssignableFrom(clazz);
    }

    @Override
    public void validate(Object target, Errors errors) {
        PostForm form = (PostForm) target;
        for (String name : form.getTagNames()) {
            if (!name.matches("[A-Za-z]+") || name.length() > 255) {
                errors.rejectValue("tags", "invalid", "Tags must contain up to 255 Latin letters each");
                return;
            }
        }
    }
}
