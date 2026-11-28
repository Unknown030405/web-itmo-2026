package ru.itmo.wp.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ru.itmo.wp.domain.Post;
import ru.itmo.wp.domain.Tag;
import ru.itmo.wp.domain.User;
import ru.itmo.wp.form.PostForm;
import ru.itmo.wp.repository.PostRepository;
import ru.itmo.wp.repository.TagRepository;

import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
public class PostService {
    private final PostRepository postRepository;
    private final TagRepository tagRepository;

    public PostService(PostRepository postRepository, TagRepository tagRepository) {
        this.postRepository = postRepository;
        this.tagRepository = tagRepository;
    }

    public List<Post> findAll() {
        return postRepository.findAllByOrderByCreationTimeDesc();
    }

    public Post findById(long id) {
        return postRepository.findById(id).orElse(null);
    }

    @Transactional
    public void writePost(User user, PostForm form) {
        Post post = new Post();
        post.setUser(user);
        post.setTitle(form.getTitle());
        post.setText(form.getText());

        Set<Tag> tags = new LinkedHashSet<>();
        Set<String> usedNames = new HashSet<>();
        for (String name : form.getTagNames()) {
            if (usedNames.add(name.toLowerCase(Locale.ROOT))) {
                Tag tag = tagRepository.findByNameIgnoreCase(name).orElseGet(() -> {
                    Tag newTag = new Tag();
                    newTag.setName(name);
                    return tagRepository.save(newTag);
                });
                tags.add(tag);
            }
        }
        post.setTags(tags);
        postRepository.save(post);
    }
}
