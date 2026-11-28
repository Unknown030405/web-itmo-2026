<#import "/spring.ftl" as spring>
<#import "commons.ftlh" as c>

<@c.page>
    <div class="users datatable">
        <div class="caption">User</div>
        <table>
            <thead>
            <tr>
                <th>Id</th>
                <th>Login</th>
                <th>Created</th>
                <#if user?? && user.admin && !user.disabled>
                    <th>Status</th>
                    <th>Actions</th>
                </#if>
            </tr>
            </thead>
            <tbody>
            <#if users?size==0>
                <tr class="noData">
                    <td colspan="<#if user?? && user.admin && !user.disabled>5<#else>3</#if>">
                        No data
                    </td>
                </tr>
            <#else>
                <#list users as listedUser>
                <tr>
                    <td class="id">${listedUser.id}</td>
                    <td class="login"><a href="<@spring.url '/user/${listedUser.id}'/>">${listedUser.login}</a></td>
                    <td class="creationTime">${listedUser.creationTime}</td>
                    <#if user?? && user.admin && !user.disabled>
                        <td><#if listedUser.disabled>Disabled<#else>Active</#if></td>
                        <td>
                            <form method="post" action="<@spring.url '/users'/>">
                                <input type="hidden" name="id" value="${listedUser.id}"/>
                                <input type="hidden" name="disabled" value="${(!listedUser.disabled)?c}"/>
                                <button type="submit"><#if listedUser.disabled>Enable<#else>Disable</#if></button>
                            </form>
                        </td>
                    </#if>
                </tr>
                </#list>
            </#if>
            </tbody>
        </table>
    </div>
</@c.page>
