import SignatureOnCreateFileName from './SignatureOnCreateFileName';

export default async function SignatureOnCreateFileNameEncoded(context) {
    return encodeURIComponent(await SignatureOnCreateFileName(context));
}
