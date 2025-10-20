import SignatureOnCreateFileDescription from './SignatureOnCreateFileDescription';

export default async function SignatureOnCreateFileDescriptionEncoded(context) {
    return encodeURIComponent(await SignatureOnCreateFileDescription(context));
}
