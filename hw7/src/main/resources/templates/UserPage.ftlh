<#import "commons.ftlh" as c>

<@c.page>
    <#if profileUser??>
        <div class="user datatable">
            <div class="caption">User</div>
            <table>
                <tbody>
                <tr><th>Id</th><td>${profileUser.id}</td></tr>
                <tr><th>Login</th><td>${profileUser.login}</td></tr>
                <tr><th>Created</th><td>${profileUser.creationTime}</td></tr>
                </tbody>
            </table>
        </div>
    <#else>
        No such user
    </#if>
</@c.page>
