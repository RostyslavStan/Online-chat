namespace backend.Inrefaces
{
    public interface IChatHub
    {
        public Task ReceiveMessage(string userName, string messege);
    }
}
