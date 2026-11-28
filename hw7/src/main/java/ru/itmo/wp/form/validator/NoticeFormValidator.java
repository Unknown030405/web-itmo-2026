package ru.itmo.wp.form.validator;

import org.springframework.stereotype.Component;
import org.springframework.validation.Errors;
import org.springframework.validation.Validator;
import ru.itmo.wp.form.NoticeForm;

import java.util.regex.Pattern;

@Component
public class NoticeFormValidator implements Validator {
    private static final Pattern CONTENT_PATTERN = Pattern.compile(
            "^(?s)(?=.*[\\p{L}\\p{Nd}])[\\p{L}\\p{Nd} !?.,\\r\\n]+$"
    );

    @Override
    public boolean supports(Class<?> clazz) {
        return NoticeForm.class.equals(clazz);
    }

    @Override
    public void validate(Object target, Errors errors) {
        if (errors.hasFieldErrors("content")) {
            return;
        }

        String content = ((NoticeForm) target).getContent();
        if (content == null || content.trim().isEmpty() || !CONTENT_PATTERN.matcher(content).matches()) {
            errors.rejectValue("content", "content.invalid-characters",
                    "Use only letters, digits, spaces, line breaks, and !?.,; include at least one letter or digit");
        }
    }
}
