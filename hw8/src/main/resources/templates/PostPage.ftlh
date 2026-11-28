<#-- @ftlvariable name="post" type="ru.itmo.wp.domain.Post" -->
<#-- @ftlvariable name="comments" type="ru.itmo.wp.domain.Comment[]" -->
<#-- @ftlvariable name="commentForm" type="ru.itmo.wp.form.CommentForm" -->
<#import "commons.ftlh" as c>

<@c.page>
    <@c.post post=post/>

    <#if post.tags?has_content>
        <div class="post-tags">
            Tags: <#list post.tags as tag>${tag.name}<#sep>, </#list>
        </div>
    </#if>

    <section class="comments">
        <h2>Comments</h2>
        <#list comments as comment>
            <div class="comment">
                <div class="information">By ${comment.user.login}, ${comment.creationTime}</div>
                <div class="body">${comment.text}</div>
            </div>
        <#else>
            <p>No comments yet.</p>
        </#list>
    </section>

    <#if user??>
        <div class="form comment-form">
            <div class="header">Add comment</div>
            <form method="post" action="">
                <div class="field">
                    <label for="text">Text</label>
                    <div class="value">
                        <textarea id="text" name="text" required>${commentForm.text!}</textarea>
                    </div>
                    <@c.error "commentForm.text"/>
                </div>
                <div class="button-field">
                    <input type="submit" value="Comment">
                </div>
            </form>
        </div>
    </#if>
</@c.page>
