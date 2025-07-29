export function User({ user }) {
    let style = user.online ? null : { color: 'salmon' }
    return <tr>
        <td style={style}>{user.id}</td>
        <td className="text-uppercase" style={style}>{user.lastname}</td>
        <td style={style}>{user.firstname}</td>
    </tr>
}